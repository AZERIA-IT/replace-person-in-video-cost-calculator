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
const price = (q) => (q.estimate ? 'about ' : '') + usd(q.clip_usd);
const cell = (q) => (q ? (q.estimate ? '~' : '') + usd(q.clip_usd) : 'no');
const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
const short = (id) => byId.get(id).name.replace(' (ours)', '');
const maker = (q) => byId.get(q.id).maker;
const rateSource = (id) => byId.get(id).proof.find((p) => p.about === 'rate').url;
// Tools are counted, not rows: Viggle sells the same swap by API and on its website.
const makers = (quotes) => new Set(quotes.map(maker));
// Short name: the maker, and how it is sold when that is not a website of its own.
const twice = (name) => prices.tools.filter((t) => t.replaces === 'person' && t.maker === name).length > 1;
function said(q) {
  if (byId.get(q.id).use === 'api') return `${maker(q)} (API)`;
  return twice(maker(q)) ? `${maker(q)} (website)` : maker(q);
}
const label = (q) => said(q) + (q.id === US ? ' (ours)' : '');

// What a tool can do in any of its modes, even when the cheapest one does less.
function longest(tool) {
  const seconds = Math.max(...tool.rates.map((r) => r.max_seconds || 0));
  return tool.stated_length || (seconds ? `${seconds} s` : 'not stated');
}
const most = (tool) => Math.max(tool.stated_people || 0, ...tool.rates.map((r) => r.max_people));
// The cheapest website that prints its rate. An estimate is said next to it, not put first.
const printed = (quotes) => quotes.find((q) => !q.estimate);
const guessed = (quotes) => quotes.find((q) => q.estimate && q.clip_usd <= printed(quotes).clip_usd);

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
    const sites = ask({ seconds: 10, website: true });
    const site = printed(sites);
    const guess = guessed(sites);
    const also = guess ? `; ${maker(guess)}'s website prints no rate and comes to about ${usd(guess.clip_usd)} in its own tests` : '';
    const ours = all.find((q) => q.id === US);
    const cheaper = makers(all.filter((q) => q.clip_usd < ours.clip_usd)).size;
    const name = (q) => (byId.get(q.id).use === 'api' ? `${maker(q)}'s API, for developers` : maker(q));
    return (
      `Replacing one whole person in a 10-second video with AI costs from **${usd(all[0].clip_usd)}** (${name(all[0])}) to **${usd(all.at(-1).clip_usd)}** (${name(all.at(-1))}) at about 720p. On a website, with no code to write, the cheapest printed rate is that of ${maker(site)}, **${usd(site.clip_usd)}**${also}. ` +
      `[Twistavo](https://twistavo.com) publishes this free calculator and is one of the ${makers(all).size} tools it compares: 10 seconds cost **${usd(ours.clip_usd)}** on Twistavo, and ${cheaper} of the ${makers(all).size - 1} others are cheaper. ` +
      `Every price was read on the tool's own pages on ${longDate}.`
    );
  },

  lengths() {
    const columns = [10, 30, 60, 120].map((seconds) => new Map(ask({ seconds }).map((q) => [q.id, q])));
    const rows = ask({ seconds: 10 }).map((q) => {
      const rate = basic(q);
      const unit = rate.usd_per_second ? usd(rate.usd_per_second) : `${rate.credits_per_second} credit${rate.credits_per_second > 1 ? 's' : ''}`;
      return [
        `[${label(q)}](${rateSource(q.id)})`,
        ...columns.map((c) => cell(c.get(q.id))),
        q.estimate ? `~${unit}` : unit,
        longest(byId.get(q.id)),
        String(most(byId.get(q.id))),
      ];
    });
    return `Each name links to the official page that gives the rate, read on ${longDate}.\n\n${table(['Tool', '10 s', '30 s', '60 s', '120 s', 'Rate per second', 'Longest clip', 'Most people'], rows)}`;
  },

  notes() {
    return ask({ seconds: 10 }).map((q) => `- ${short(q.id)}: ${byId.get(q.id).note}`).join('\n');
  },

  page_notes() {
    return `<ul class="small">\n${ask({ seconds: 10, face: true }).map((q) => `<li>${short(q.id)}: ${byId.get(q.id).note}</li>`).join('\n')}\n</ul>`;
  },

  // The smallest purchases that hold ten seconds, ours included at its real rank.
  lowest() {
    const up = (quotes) => quotes.filter((q) => q.purchase).sort((a, b) => a.purchase_usd - b.purchase_usd);
    const [least] = up(ask({ seconds: 10 }));
    const once = up(ask({ seconds: 10, once: true }));
    const ours = once.find((q) => q.id === US);
    const rank = ours === once.at(-1) ? 'the highest' : `number ${once.indexOf(ours) + 1}`;
    const whole = least.credits === byId.get(least.id).purchases.find((p) => p.name === least.purchase).credits;
    return (
      `Nothing, if you accept a watermark: Viggle's Mix replaces one person with free credits that come back every day; how many seconds they cover is not stated. ` +
      `Of the tools in this table, the lowest first payment is ${plan(least.purchase_usd)} at ${label(least)}, but it is a monthly plan${whole ? ' and 10 seconds use all of it, so a second try costs more' : ''}. ` +
      `The smallest single payment is ${plan(once[0].purchase_usd)} at ${maker(once[0])}, then ${plan(once[1].purchase_usd)} at ${maker(once[1])}. Ours is ${plan(ours.purchase_usd)}, ${rank} of the ${once.length} single payments.`
    );
  },

  first() {
    const rows = ask({ seconds: 10 })
      .filter((q) => q.purchase)
      .sort((a, b) => a.purchase_usd - b.purchase_usd || a.clip_usd - b.clip_usd)
      .map((q) => {
        const tool = byId.get(q.id);
        const bought = tool.purchases.find((p) => p.name === q.purchase);
        const holds = Math.floor((bought.credits - (tool.credits_per_person || 0)) / basic(q).credits_per_second);
        return [label(q), plan(q.purchase_usd), q.purchase_kind === 'month' ? 'monthly plan' : 'single payment', `${count(bought.credits)} credits, ${q.estimate ? '~' : ''}${holds} s`, cell(q)];
      });
    return table(['Tool', 'First payment', 'Kind', 'What it holds', 'Share used by 10 s'], rows);
  },

  dollars() {
    const sold = [...makers(ask({ seconds: 10 }))].length;
    const apis = prices.tools.filter((t) => t.use === 'api' && t.replaces === 'person');
    const say = (t) => {
      const modes = [...new Set(t.rates.map((r) => r.mode))].map((mode) => t.rates.filter((r) => r.mode === mode));
      const sizes = (rates) => `${list(rates.map((r) => `${usd(r.usd_per_second)} at ${r.resolution}p`))} with ${rates[0].mode}`;
      const text = modes.some((rates) => rates.length > 1) ? modes.map(sizes).join('; ') : list(modes.map(([r]) => `${usd(r.usd_per_second)} in ${r.mode}`));
      return `${t.maker}'s API (${text})`;
    };
    return `All ${sold} tools above do. ${['No', 'One', 'Two', 'Three', 'Four'][apis.length]} print a price in dollars per second: ${list(apis.map(say))}. The others take credits, and a credit is not worth the same from one tool to the next.`;
  },

  cheapest() {
    const [api] = ask({ seconds: 10 }).filter((q) => byId.get(q.id).use === 'api');
    const sites = ask({ seconds: 10, website: true });
    const site = printed(sites);
    const guess = guessed(sites);
    const also = guess ? ` ${maker(guess)}'s ${guess.mode} may cost a little less, but its website prints no rate.` : '';
    const [once] = ask({ seconds: 10, website: true, once: true });
    const buys = (q) => byId.get(q.id).purchases.find((p) => p.name === q.purchase);
    const holds = Math.floor(buys(once).credits / basic(once).credits_per_second);
    return [
      `- **If you can call an API:** ${maker(api)}, in ${api.mode} mode, at ${usd(perSecond(api))} a second.`,
      `- **On a website:** ${maker(site)}, with ${site.mode}, at about $${perSecond(site).toFixed(3)} a second on its ${plan(site.purchase_usd)} monthly plan.${also}`,
      `- **On a website, without a subscription:** ${maker(once)}, ${plan(once.purchase_usd)} once for ${count(buys(once).credits)} credits, about ${holds} seconds.`,
    ].join('\n');
  },

  second() {
    const quotes = ask({ seconds: 10 }).filter((q) => q.purchase);
    return `In dollars, on the purchase you need for 10 seconds, one second costs ${list(quotes.map((q) => `${q.estimate ? 'about ' : ''}$${perSecond(q).toFixed(3)} at ${said(q)}`))}.`;
  },

  fifteen() {
    const quotes = ask({ seconds: 15 });
    const ours = quotes.find((q) => q.id === US);
    return (
      `Between ${usd(quotes[0].clip_usd)} and ${usd(quotes.at(-1).clip_usd)} for one person at about 720p. Cheapest first: ${list(quotes.map((q) => `${said(q)} ${price(q)}`))}. ` +
      `On Twistavo, 15 seconds use ${ours.credits} credits, or ${usd(ours.clip_usd)} of the ${plan(ours.purchase_usd)} ${ours.purchase} plan.`
    );
  },

  people() {
    const cells = [[2, 10], [3, 10], [4, 10], [4, 60]].map(([people, seconds]) => new Map(ask({ people, seconds }).map((q) => [q.id, q])));
    const rows = [...cells[0].values()].map((q) => [label(q), ...cells.map((c) => cell(c.get(q.id)))]);
    return table(['Tool', '2 people, 10 s', '3 people, 10 s', '4 people, 10 s', '4 people, 60 s'], rows);
  },

  onerun() {
    const how = (q) => (q.mode === 'agent' ? ' in agent mode' : basic(q).api ? ' by its API' : '');
    const say = (seconds) => list(ask({ seconds, oneRun: true }).map((q) => `${said(q)} ${price(q)}${how(q)}`));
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
        return `<tr><td><a href="${rateSource(q.id)}">${byId.get(q.id).name}</a></td><td>${cell(q)}</td><td>${first}</td><td>${q.parts === null ? 'not stated' : q.parts}</td><td>${q.mode}</td></tr>`;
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
