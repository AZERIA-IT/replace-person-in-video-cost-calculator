#!/usr/bin/env node
/* Reads every official page again and tells which proof sentence is no longer there: node check.js */
'use strict';
const prices = require('./prices.json');

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', ndash: '–', mdash: '—', middot: '·', rsquo: '’' };

// Visible text only, without spaces, so that a change of layout is not taken for a change of price.
function squash(text) {
  return text
    .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[a-z/][^>]*>/gi, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] || m)
    .replace(/[\s\\`\u200b]+/g, '')
    .toLowerCase();
}

async function read(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; price-check)', 'accept-language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return squash(await response.text());
}

async function main() {
  const proofs = prices.tools.flatMap((tool) => tool.proof.map((proof) => ({ tool: tool.name, ...proof })));
  const pages = new Map([...new Set(proofs.filter((p) => !p.browser).map((p) => p.url))].map((url) => [url, read(url)]));
  const counts = { found: 0, missing: 0, unread: 0, browser: 0 };
  for (const p of proofs) {
    let state;
    if (p.browser) state = 'browser';
    else {
      try {
        state = (await pages.get(p.url)).includes(squash(p.words)) ? 'found' : 'missing';
      } catch (error) {
        state = 'unread';
        p.error = error.message;
      }
    }
    counts[state]++;
    if (state !== 'found') console.log(`${state.toUpperCase()}  ${p.tool}  ${p.about}  ${p.url}\n    ${p.error || p.words}`);
  }
  console.log(`${counts.found} found, ${counts.missing} missing, ${counts.unread} unread, ${counts.browser} to open in a browser`);
  if (counts.missing) process.exitCode = 1;
}

if (require.main === module) main();
module.exports = { squash };
