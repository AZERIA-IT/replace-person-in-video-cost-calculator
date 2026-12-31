/* Cost of replacing a person in a video. Runs in Node and in a browser, no dependency. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.SwapCost = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DEFAULTS = { seconds: 10, people: 1, resolution: 720, once: false, oneRun: false, website: false, face: false };

  const cents = (usd) => Math.round(usd * 100 + 1e-6) / 100;

  // Parts the video must be cut into. null when the tool states no longest clip.
  function partsFor(seconds, rate) {
    return rate.max_seconds ? Math.ceil(seconds / rate.max_seconds) : null;
  }

  // Seconds billed: started seconds count, and each part costs at least the tool's minimum.
  function billedSeconds(seconds, rate) {
    return Math.max(Math.ceil(seconds), (partsFor(seconds, rate) || 1) * (rate.min_seconds || 0));
  }

  // The cheapest single purchase that holds the credits, or several of the same one-time pack when none does.
  function purchaseFor(credits, purchases, once) {
    const open = purchases.filter((p) => !once || p.kind === 'one-time');
    const enough = open.filter((p) => p.credits >= credits).map((p) => ({ ...p, count: 1 }));
    const repeated = open
      .filter((p) => p.kind === 'one-time')
      .map((p) => ({ ...p, count: Math.ceil(credits / p.credits) }));
    const options = enough.length ? enough : repeated;
    options.sort((a, b) => a.usd * a.count - b.usd * b.count || b.credits * b.count - a.credits * a.count);
    return options[0] || null;
  }

  function priceRate(tool, rate, ask) {
    const seconds = billedSeconds(ask.seconds, rate);
    const quote = {
      id: tool.id,
      tool: tool.name,
      mode: rate.mode,
      resolution: rate.resolution,
      billed_seconds: seconds,
      parts: partsFor(ask.seconds, rate),
      estimate: Boolean(tool.estimate),
    };
    if (rate.usd_per_second) {
      return { ...quote, credits: null, clip_usd: cents(seconds * rate.usd_per_second), purchase: null, purchase_usd: null };
    }
    const credits = seconds * rate.credits_per_second + ask.people * (tool.credits_per_person || 0);
    const bought = purchaseFor(credits, tool.purchases, ask.once);
    if (!bought) return null;
    return {
      ...quote,
      credits,
      clip_usd: cents((credits * bought.usd) / bought.credits),
      purchase: (bought.count > 1 ? `${bought.count} x ` : '') + bought.name,
      purchase_kind: bought.kind,
      purchase_usd: cents(bought.usd * bought.count),
    };
  }

  // One tool: its cheapest rate that fits the question, or the reason why none does.
  function quoteTool(tool, question) {
    const ask = { ...DEFAULTS, ...question };
    if (tool.replaces === 'face' && !ask.face) return { reason: 'changes the face only' };
    if (tool.use === 'api' && ask.website) return { reason: 'sold as an API, for developers' };
    const filters = [
      [(r) => !(ask.website && r.api), 'sold as an API, for developers'],
      [(r) => r.max_people >= ask.people, `takes fewer than ${ask.people} people at a published price`],
      [(r) => (r.resolution === null ? ask.resolution <= 720 : r.resolution >= ask.resolution), `publishes no rate at ${ask.resolution}p`],
      [(r) => !ask.oneRun || (r.max_seconds || 0) >= ask.seconds, `does not state ${ask.seconds} seconds in one run`],
    ];
    let rates = tool.rates;
    for (const [fits, reason] of filters) {
      rates = rates.filter(fits);
      if (!rates.length) return { reason };
    }
    // The rate that uses the least, not the one that happens to fall on a larger plan.
    const used = (r) => billedSeconds(ask.seconds, r) * (r.usd_per_second || r.credits_per_second);
    const [rate] = [...rates].sort((a, b) => used(a) - used(b) || (partsFor(ask.seconds, a) || 1) - (partsFor(ask.seconds, b) || 1));
    const quote = priceRate(tool, rate, ask);
    if (!quote) return { reason: ask.once ? 'sells no single payment for it' : 'has no plan large enough' };
    return { quote };
  }

  // Every tool, cheapest first. The order depends on the price alone.
  function compare(tools, question) {
    const ask = { ...DEFAULTS, ...question };
    if (!(ask.seconds > 0 && ask.seconds <= 3600)) throw new RangeError('seconds must be between 1 and 3600');
    if (!(Number.isInteger(ask.people) && ask.people >= 1)) throw new RangeError('people must be a whole number from 1');
    const quotes = [];
    const left_out = [];
    for (const tool of tools) {
      const { quote, reason } = quoteTool(tool, ask);
      if (quote) quotes.push(quote);
      else left_out.push({ id: tool.id, tool: tool.name, reason });
    }
    quotes.sort((a, b) => a.clip_usd - b.clip_usd || (a.purchase_usd || 0) - (b.purchase_usd || 0));
    return { ask, quotes, left_out };
  }

  return { compare, quoteTool, purchaseFor, billedSeconds, partsFor, cents };
});
