#!/usr/bin/env node
/* Command line: node cost.js 15 --people 2 */
'use strict';
const { compare } = require('./calculator');
const prices = require('./prices.json');

const HELP = `How much does it cost to replace a person in a video with AI?

  node cost.js [seconds] [options]

  --people N         people to replace (default 1)
  --resolution N     smallest output size: 480, 720 or 1080 (default 720)
  --once             no subscription: single payments and pay as you go only
  --one-run          the whole video in one run, no cutting
  --website          leave out the tools sold as an API
  --face             add the tools that change the face only
  --json             print JSON
`;

function parse(args) {
  const ask = {};
  let json = false;
  const number = (value, name) => {
    const n = Number(value);
    if (value === undefined || !Number.isFinite(n)) throw new Error(`${name} needs a number`);
    return n;
  };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--people') ask.people = number(args[++i], a);
    else if (a === '--resolution') ask.resolution = number(args[++i], a);
    else if (a === '--once') ask.once = true;
    else if (a === '--one-run') ask.oneRun = true;
    else if (a === '--website') ask.website = true;
    else if (a === '--face') ask.face = true;
    else if (a === '--json') json = true;
    else if (a === '--help' || a === '-h') return { help: true };
    else if (/^\d/.test(a)) ask.seconds = number(a, 'seconds');
    else throw new Error(`unknown option ${a}`);
  }
  return { ask, json };
}

function print({ ask, quotes, left_out }) {
  const rows = [['Tool', 'This video', 'You pay first', 'Parts', 'Mode']];
  for (const q of quotes) {
    rows.push([
      q.tool,
      (q.estimate ? '~' : '') + `$${q.clip_usd.toFixed(2)}`,
      q.purchase ? `$${q.purchase_usd.toFixed(2)} (${q.purchase}${q.purchase_kind === 'month' ? ', monthly' : ''})` : 'pay as you go',
      q.parts === null ? 'not stated' : String(q.parts),
      q.mode,
    ]);
  }
  const width = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c].length)));
  console.log(`Replace ${ask.people} ${ask.people > 1 ? 'people' : 'person'} in a ${ask.seconds}-second video, cheapest first\n`);
  for (const r of rows) console.log(r.map((v, c) => v.padEnd(width[c])).join('  ').trimEnd());
  if (left_out.length) console.log('\nLeft out:\n' + left_out.map((t) => `  ${t.tool}: ${t.reason}`).join('\n'));
  console.log(`\nUS dollars before tax, read on official pages on ${prices.read_on}. Published by Twistavo, one of the tools listed.`);
}

try {
  const { ask, json, help } = parse(process.argv.slice(2));
  if (help) console.log(HELP);
  else {
    const result = compare(prices.tools, ask);
    if (json) console.log(JSON.stringify({ read_on: prices.read_on, ...result }, null, 2));
    else print(result);
  }
} catch (error) {
  console.error(`${error.message}\n\n${HELP}`);
  process.exitCode = 1;
}
