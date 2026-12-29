function instant(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?(Z|[+-]\d\d:\d\d)$/.test(value)
      || !Number.isFinite(Date.parse(value)) ||
      new Date(value.slice(0,10)).toISOString().slice(0,10) !== value.slice(0,10))
    throw new TypeError('Expected ISO timestamp with UTC offset');
  return Date.parse(value);
}

const airport = code => typeof code === 'string' && /^[A-Z]{3}$/.test(code);
const validAmount = n => Number.isSafeInteger(n) && n >= 0;

export function searchRoutes(legs, {from, to, currency = 'USD', minWait = 45,
  maxWait = 240, budget = Number.MAX_SAFE_INTEGER, nonstop = false, sort = 'price'}) {
  if (!airport(from) || !airport(to) || from === to || !airport(currency) ||
      ![minWait,maxWait,budget].every(validAmount) || minWait > maxWait ||
      !['price','minutes'].includes(sort) || typeof nonstop !== 'boolean')
    throw new TypeError('Invalid search options');
  const ids = new Set();
  const departures = new Map();
  for (const leg of legs) {
    const {id,from:a,to:b,depart,arrive,price,currency:unit} = leg;
    const start = instant(depart), end = instant(arrive);
    if (!airport(a) || !airport(b) || a === b || typeof id !== 'string' || !id.trim() ||
        ids.has(id) || !validAmount(price) || !airport(unit) || end <= start)
      throw new TypeError('Invalid or duplicate flight leg');
    ids.add(id);
    if (unit !== currency) continue;
    if (!departures.has(a)) departures.set(a, []);
    departures.get(a).push({...leg,start,end});
  }
  const results = [];
  function add(first, last) {
    const price = first.price + (last?.price ?? 0);
    if (price > budget) return;
    results.push({ids:last ? [first.id,last.id] : [first.id], via:last ? first.to : null,
      price,currency, minutes:Math.round(((last ?? first).end-first.start)/60000),
      wait:last ? (last.start-first.end)/60000 : 0, depart:first.depart, arrive:(last ?? first).arrive});
  }
  for (const first of departures.get(from) ?? []) {
    if (first.to === to) add(first);
    else if (!nonstop) for (const last of departures.get(first.to) ?? []) {
      const wait = (last.start-first.end)/60000;
      if (last.to === to && wait >= minWait && wait <= maxWait) add(first,last);
    }
  }
  return results.sort((a,b) => a[sort]-b[sort] || a.price-b.price || a.minutes-b.minutes);
}

export function fareSummary(routes) {
  if (!routes.length) return null;
  const currency = routes[0].currency;
  if (!airport(currency) || routes.some(r => r.currency !== currency || !validAmount(r.price)))
    throw new TypeError('Expected fares in one currency');
  const prices = routes.map(r=>r.price).sort((a,b)=>a-b);
  const mid = Math.floor(prices.length/2);
  return {currency, lowest: prices[0], highest: prices.at(-1),
    median: prices.length%2 ? prices[mid] : prices[mid-1]/2 + prices[mid]/2};
}
