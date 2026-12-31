#!/usr/bin/env node
/* Writes prices.js and the price blocks of README.md and index.html from prices.json: node build.js */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { compare } = require('./calculator');
const prices = require('./prices.json');

const US = 'twistavo';
const byId = new Map(prices.tools.map((t) => [t.id, t]));
const usd = (n) => `$${n.toFixed(2)}`;
const plan = (n) => usd(n).replace('.00', '');
const count = (n) => n.toLocaleString('en-US');
const longDate = new Date(`${prices.read_on}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const ask = (question) => compare(prices.tools, question).quotes;
const price = (q) => (q ? (q.estimate ? 'about ' : '') + usd(q.clip_usd) : 'no');
const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
const short = (id) => byId.get(id).name.replace(' (ours)', '');
const maker = (q) => byId.get(q.id).maker;
const rateSource = (id) => byId.get(id).proof.find((p) => p.about === 'rate').url;
const host = (url) => new URL(url).hostname.replace('www.', '');
// Tools are counted, not rows: Viggle sells the same swap by API and on its website.
const makers = (quotes) => new Set(quotes.map(maker));

function length(rate) {
  if (!rate.max_seconds) return 'not stated';
  return rate.max_seconds > 120 ? `${rate.max_seconds / 60} min` : `${rate.max_seconds} s`;
}

// The rate used for ten seconds and one person, with the tool it belongs to.
function basic(q) {
  const tool = byId.get(q.id);
  return tool.rates.find((r) => r.mode === q.mode && r.resolution === q.resolution);
}

function perSecond(q) {
  const rate = basic(q);
  if (rate.usd_per_second) return rate.usd_per_second;
  const bought = byId.get(q.id).purchases.find((p) => p.name === q.purchase);
  return Math.round((rate.credits_per_second * bought.usd * 1000) / bought.credits + 1e-6) / 1000;
}

const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.join(' | ')} |`).join('\n');

const blocks = {
  answer() {
    const all = ask({ seconds: 10 });
    const site = ask({ seconds: 10, website: true })[0];
    const ours = all.find((q) => q.id === US);
    const cheaper = makers(all.filter((q) => q.clip_usd < ours.clip_usd)).size;
    const name = (q) => (byId.get(q.id).use === 'api' ? `${maker(q)}'s API, for developers` : maker(q));
    return (
      `Replacing one whole person in a 10-second video with AI costs from **${usd(all[0].clip_usd)}** (${name(all[0])}) to **${usd(all.at(-1).clip_usd)}** (${name(all.at(-1))}) at about 720p; the cheapest website, with no code to write, is ${maker(site)} at **${usd(site.clip_usd)}**. ` +
      `[Twistavo](https://twistavo.com) publishes this free calculator and is one of the ${makers(all).size} tools it compares: 10 seconds cost **${usd(ours.clip_usd)}** on Twistavo, and ${cheaper} of the ${makers(all).size - 1} others are cheaper. ` +
      `Every price was read on the tool's own pages on ${longDate}.`
    );
  },

  lengths() {
    const columns = [10, 30, 60, 120].map((seconds) => new Map(ask({ seconds }).map((q) => [q.id, q])));
    const rows = ask({ seconds: 10 }).map((q) => {
      const rate = basic(q);
      const unit = rate.usd_per_second ? `${usd(rate.usd_per_second)}` : `${rate.credits_per_second} credit${rate.credits_per_second > 1 ? 's' : ''}`;
      return [
        byId.get(q.id).name,
        ...columns.map((c) => price(c.get(q.id))),
        q.estimate ? `about ${unit}` : unit,
        rate.min_seconds ? `${rate.min_seconds} s` : 'not stated',
        length(rate),
        q.id === 'viggle-remake-web' ? 'no limit stated' : String(Math.max(...byId.get(q.id).rates.filter((r) => r.credits_per_second === rate.credits_per_second && r.usd_per_second === rate.usd_per_second).map((r) => r.max_people))),
        `[${host(rateSource(q.id))}](${rateSource(q.id)}), ${prices.read_on}`,
      ];
    });
    return table(['Tool', '10 s', '30 s', '60 s', '120 s', 'Rate per second', 'Shortest bill', 'Longest clip', 'People at this rate', 'Source, read on'], rows);
  },

  notes() {
    return ask({ seconds: 10 }).map((q) => `- ${short(q.id)}: ${byId.get(q.id).note}`).join('\n');
  },

  page_notes() {
    return `<ul class="small">\n${ask({ seconds: 10, face: true }).map((q) => `<li>${short(q.id)}: ${byId.get(q.id).note}</li>`).join('\n')}\n</ul>`;
  },

  first() {
    const rows = ask({ seconds: 10 })
      .filter((q) => q.purchase)
      .sort((a, b) => a.purchase_usd - b.purchase_usd || a.clip_usd - b.clip_usd)
      .map((q) => {
        const tool = byId.get(q.id);
        const bought = tool.purchases.find((p) => p.name === q.purchase);
        const holds = Math.floor((bought.credits - (tool.credits_per_person || 0)) / basic(q).credits_per_second);
        return [tool.name, plan(q.purchase_usd), q.purchase_kind === 'month' ? 'monthly plan' : 'single payment', `${count(bought.credits)} credits, ${holds} s`, usd(q.clip_usd)];
      });
    return table(['Tool', 'First payment', 'Kind', 'What it holds', 'Share used by 10 s'], rows);
  },

  second() {
    const quotes = ask({ seconds: 10 }).filter((q) => q.purchase);
    return `In dollars, on the purchase you need for 10 seconds, one second costs ${list(quotes.map((q) => `${q.estimate ? 'about ' : ''}$${perSecond(q).toFixed(3)} at ${short(q.id)}`))}.`;
  },

  fifteen() {
    const quotes = ask({ seconds: 15 });
    const ours = quotes.find((q) => q.id === US);
    return (
      `Between ${usd(quotes[0].clip_usd)} and ${usd(quotes.at(-1).clip_usd)} for one person at about 720p. Cheapest first: ${list(quotes.map((q) => `${short(q.id)} ${price(q)}`))}. ` +
      `On Twistavo, 15 seconds use ${ours.credits} credits, or ${usd(ours.clip_usd)} of the ${plan(ours.purchase_usd)} ${ours.purchase} plan.`
    );
  },

  people() {
    const cells = [[2, 10], [3, 10], [4, 10], [4, 60]].map(([people, seconds]) => new Map(ask({ people, seconds }).map((q) => [q.id, q])));
    const rows = [...cells[0].values()].map((q) => [byId.get(q.id).name, ...cells.map((c) => price(c.get(q.id)))]);
    return table(['Tool', '2 people, 10 s', '3 people, 10 s', '4 people, 10 s', '4 people, 60 s'], rows);
  },

  onerun() {
    const say = (seconds) => list(ask({ seconds, oneRun: true }).map((q) => `${short(q.id)} ${price(q)}${q.mode === 'agent' ? ' in agent mode' : ''}`));
    return `- 60 seconds in one run: ${say(60)}.\n- 120 seconds in one run: ${say(120)}.`;
  },

  face() {
    const quotes = ask({ seconds: 10, face: true }).filter((q) => byId.get(q.id).replaces === 'face');
    return `For 10 seconds: ${list(quotes.map((q) => `[${short(q.id)}](${rateSource(q.id)}) ${price(q)}`))}.`;
  },

  unrated() {
    return prices.no_fixed_rate.map((t) => `[${t.tool}](${t.url}) (${t.why})`).join('; ') + '.';
  },

  page_answer() {
    return `<p class="lead">${blocks.answer().replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')}</p>`;
  },

  page_rows() {
    return ask({ seconds: 10 })
      .map((q) => {
        const first = q.purchase ? `${plan(q.purchase_usd)}, ${q.purchase}${q.purchase_kind === 'month' ? ', monthly' : ', once'}` : 'pay as you go';
        return `<tr><td><a href="${rateSource(q.id)}">${byId.get(q.id).name}</a></td><td>${price(q)}</td><td>${first}</td><td>${q.parts === null ? 'not stated' : q.parts}</td><td>${q.mode}</td></tr>`;
      })
      .join('\n');
  },
};

// Replaces what stands between <!-- name --> and <!-- /name -->.
function fill(text) {
  return text.replace(/<!-- (\w+) -->\n[\s\S]*?\n<!-- \/\1 -->/g, (whole, name) => {
    if (!blocks[name]) throw new Error(`unknown block ${name}`);
    return `<!-- ${name} -->\n${blocks[name]()}\n<!-- /${name} -->`;
  });
}

function outputs() {
  const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
  return {
    'prices.js': `/* Written by build.js from prices.json, for index.html. */\nconst PRICES = ${JSON.stringify(prices)};\n`,
    'README.md': fill(read('README.md')),
    'index.html': fill(read('index.html')),
  };
}

if (require.main === module) {
  for (const [file, text] of Object.entries(outputs())) fs.writeFileSync(path.join(__dirname, file), text);
  console.log('prices.js, README.md and index.html are up to date');
}
module.exports = { outputs };
