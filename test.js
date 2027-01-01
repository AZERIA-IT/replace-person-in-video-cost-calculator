/* node --test */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { compare, quoteTool, purchaseFor, billedSeconds, partsFor } = require('./calculator');
const { outputs } = require('./build');
const { squash } = require('./check');
const prices = require('./prices.json');

const tool = (id) => prices.tools.find((t) => t.id === id);
const quote = (id, question) => quoteTool(tool(id), question).quote;

test('gives the examples the tools publish themselves', () => {
  // Magic Hour: "a 10-second clip uses 960 credits and a 30-second clip uses 2,880 [...] $2.40 or $7.20"
  assert.equal(quote('magic-hour', { seconds: 10 }).credits, 960);
  assert.equal(quote('magic-hour', { seconds: 10 }).clip_usd, 2.4);
  assert.equal(quote('magic-hour', { seconds: 30 }).credits, 2880);
  assert.equal(quote('magic-hour', { seconds: 30 }).clip_usd, 7.2);
  // Revid: "A 10-second clip on Base is 150 credits, about $2.93 on the Growth plan"
  assert.equal(quote('revid', { seconds: 10 }).credits, 150);
  assert.equal(quote('revid', { seconds: 10 }).clip_usd, 2.93);
  // Viggle's website, from its own tests: "Money Fan (0:15) 6 credits", "Gentleman 1min56s, lead and four co-stars 116 credits"
  assert.equal(quote('viggle-remake-web', { seconds: 15 }).credits, 6);
  assert.equal(quote('viggle-remake-web', { seconds: 116, people: 5 }).credits, 116);
  // Pruna: "720p 0.03$ per second of output video"
  assert.equal(quote('pruna', { seconds: 10 }).clip_usd, 0.3);
  // Pruna: "a 10 second video costs [...] $1.00 at 768p" with P-Video-2-Pro-Replace, the one that states a longest clip
  assert.equal(quote('pruna', { seconds: 10, oneRun: true }).clip_usd, 1);
  // Viggle: "An 8.3-second driving video reserves 9 seconds: 18 credits ($0.18) with lite"
  assert.equal(quote('viggle-remake-api', { seconds: 8.3 }).clip_usd, 0.18);
  // Artificial Studio: "A 10-second swap with PixVerse costs 80 credits"
  assert.equal(quote('artificial-studio', { seconds: 10 }).credits, 80);
  // Coura: "a 5-second clip costs 150 credits and a 10-second clip costs 300"
  assert.equal(quote('coura', { seconds: 5 }).credits, 150);
  // oVideo: "A 10 second Standard video at 720p is 190 credits"
  assert.equal(quote('ovideo', { seconds: 10 }).credits, 190);
  // EaseGen: "720p HD — 4 credits/s (4s = 16 credits, 5s = 20 credits)"
  assert.equal(quote('easegen', { seconds: 4 }).credits, 16);
  assert.equal(quote('easegen', { seconds: 5 }).credits, 20);
  // eroq: 300 credits for a 10-second clip, plus one 10-credit picture per person
  assert.equal(quote('eroq', { seconds: 10, people: 2 }).credits, 320);
  // Twistavo: "$13.50 for a 60-second clip in Standard 720p on Starter [...] 1,080 credits"
  assert.equal(quote('twistavo', { seconds: 60 }).credits, 1080);
  assert.equal(quote('twistavo', { seconds: 60 }).clip_usd, 13.5);
});

test('bills started seconds and the minimum length', () => {
  const rate = { min_seconds: 5, max_seconds: 30 };
  assert.equal(billedSeconds(1, rate), 5);
  assert.equal(billedSeconds(7.2, rate), 8);
  assert.equal(billedSeconds(31, rate), 31);
  assert.equal(billedSeconds(12, { min_seconds: null, max_seconds: null }), 12);
});

test('cuts a video that is longer than the longest clip', () => {
  assert.equal(partsFor(30, { max_seconds: 30 }), 1);
  assert.equal(partsFor(31, { max_seconds: 30 }), 2);
  assert.equal(partsFor(60, { max_seconds: null }), null);
  assert.equal(quote('coura', { seconds: 60 }).parts, 4);
});

test('picks the cheapest single purchase, and several packs only when none is enough', () => {
  const small = { name: 'small', kind: 'one-time', usd: 5, credits: 100 };
  const large = { name: 'large', kind: 'one-time', usd: 12, credits: 300 };
  const plan = { name: 'plan', kind: 'month', usd: 9, credits: 300 };
  assert.equal(purchaseFor(80, [large, small, plan], false).name, 'small');
  assert.equal(purchaseFor(200, [large, small, plan], false).name, 'plan');
  assert.equal(purchaseFor(200, [large, small, plan], true).name, 'large');
  assert.deepEqual([purchaseFor(500, [large, small], true).name, purchaseFor(500, [large, small], true).count], ['large', 2]);
  assert.equal(purchaseFor(500, [plan], false), null);
});

test('a larger plan never hides behind a dearer rate', () => {
  for (const seconds of [5, 10, 15, 30, 45, 60, 90, 120]) {
    const q = quote('magic-hour', { seconds });
    assert.equal(q.resolution, 720, `${seconds} s`);
  }
});

test('filters by people, size, single payment, one run and website', () => {
  const ids = (question) => compare(prices.tools, question).quotes.map((q) => q.id);
  assert.ok(!ids({ people: 4 }).includes('coura'));
  assert.ok(ids({ people: 4 }).includes('twistavo'));
  assert.deepEqual(ids({ people: 7 }), ['viggle-remake-api']);
  assert.ok(!ids({ resolution: 1080 }).includes('revid'), 'a size that is not stated is not promised');
  assert.ok(!ids({ once: true }).includes('revid'));
  assert.ok(ids({ once: true }).includes('ez-character'));
  assert.deepEqual(ids({ seconds: 120, oneRun: true }).sort(), ['pruna', 'revid', 'twistavo', 'viggle-remake-web']);
  assert.ok(!ids({ website: true }).includes('pruna'));
  assert.ok(!ids({}).includes('mindface-face-swap'));
  assert.ok(ids({ face: true }).includes('mindface-face-swap'));
});

test('puts the cheapest first, whoever it is', () => {
  for (const seconds of [1, 10, 15, 30, 60, 120, 300]) {
    for (const people of [1, 2, 4]) {
      const paid = compare(prices.tools, { seconds, people }).quotes.map((q) => q.clip_usd);
      assert.deepEqual(paid, [...paid].sort((a, b) => a - b));
    }
  }
  const code = fs.readFileSync(path.join(__dirname, 'calculator.js'), 'utf8');
  assert.ok(!/twistavo/i.test(code), 'the calculator knows no tool by name');
});

test('a mode sold only by API is not offered on a website', () => {
  assert.equal(quote('magic-hour', { seconds: 60, oneRun: true }).mode, 'Wan Animate, by API');
  assert.equal(quote('magic-hour', { seconds: 60, oneRun: true }).clip_usd, 9.12);
  assert.equal(quote('magic-hour', { seconds: 60, oneRun: true, website: true }), undefined);
  assert.equal(quote('magic-hour', { seconds: 60, website: true }).parts, 2);
});

test('the README gives each tool its own maximum, not that of its cheapest mode', () => {
  const line = (name) => outputs()['README.md'].split('\n').find((l) => l.startsWith(`| [${name}]`)).split(' | ');
  assert.deepEqual(line('Viggle (website)').slice(-2), ['300 s', '8 |']);
  assert.deepEqual(line('eroq').slice(-2), ['10 s, or 60 s from a link', '4 |']);
  assert.deepEqual(line('Pruna (API)').slice(-2), ['120 s', '3 |']);
  assert.deepEqual(line('Magic Hour').slice(-2), ['60 s', '3 |']);
  assert.deepEqual(line('Artificial Studio').slice(-2), ['30 s', '4 |']);
});

test('says why a tool is left out, and forgets none', () => {
  const { quotes, left_out } = compare(prices.tools, { people: 4, seconds: 60, resolution: 1080, once: true });
  assert.equal(quotes.length + left_out.length, prices.tools.length);
  assert.ok(left_out.every((t) => t.reason));
});

test('refuses a question without sense', () => {
  assert.throws(() => compare(prices.tools, { seconds: 0 }), RangeError);
  assert.throws(() => compare(prices.tools, { seconds: NaN }), RangeError);
  assert.throws(() => compare(prices.tools, { people: 1.5 }), RangeError);
});

test('every tool has a rate, a proof, an official address and a date', () => {
  assert.match(prices.read_on, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Set(prices.tools.map((t) => t.id)).size, prices.tools.length);
  for (const t of prices.tools) {
    const site = new URL(t.url).hostname.split('.').slice(-2).join('.');
    assert.ok(t.proof.some((p) => p.about === 'rate'), `${t.name}: rate`);
    for (const p of t.proof) {
      assert.ok(new URL(p.url).hostname.endsWith(site), `${t.name}: ${p.url} is not its own site`);
      assert.ok(p.words.length > 5);
    }
    for (const r of t.rates) {
      assert.ok(r.usd_per_second > 0 || (r.credits_per_second > 0 && t.purchases.length), t.name);
      assert.ok(r.max_people >= 1);
      assert.ok(r.max_seconds === null || r.max_seconds > (r.min_seconds || 0));
    }
  }
});

test('README.md, index.html and prices.js match prices.json', () => {
  for (const [file, text] of Object.entries(outputs())) {
    assert.equal(fs.readFileSync(path.join(__dirname, file), 'utf8'), text, `${file} is out of date, run: node build.js`);
    assert.doesNotMatch(text, /<!-- (\w+) -->\s*<!-- \/\1 -->/, `${file} has an empty block`);
  }
});

test('the command line answers, and explains a mistake', () => {
  const run = (...args) => execFileSync(process.execPath, [path.join(__dirname, 'cost.js'), ...args], { encoding: 'utf8' });
  assert.match(run('15'), /15-second video, cheapest first/);
  assert.equal(JSON.parse(run('60', '--people', '2', '--json')).ask.people, 2);
  const bad = spawnSync(process.execPath, [path.join(__dirname, 'cost.js'), '--poeple', '2'], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /unknown option --poeple/);
});

test('the source check reads text, not markup', () => {
  assert.equal(squash('<p>18&nbsp;credits <b>a</b> second</p><script>x</script>'), '18creditsasecond');
});
