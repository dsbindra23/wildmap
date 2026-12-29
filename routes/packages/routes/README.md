# Wildmap routes

A dependency-free ES module for Node and browsers. From the routes directory:

```js
import {searchRoutes, fareSummary} from './packages/routes/index.mjs';
const legs = [{id:'A', from:'SFO', to:'DEN', depart:'2027-01-12T08:00-08:00',
  arrive:'2027-01-12T11:30-07:00', price:8950, currency:'USD'}];
const routes = searchRoutes(legs, {from:'SFO',to:'DEN'});
console.log(routes[0].minutes, fareSummary(routes).lowest); // 150 8950
```

Supply a finite schedule with unique string IDs, uppercase three-letter codes and explicit offsets. Filter departure dates before searching if needed, retaining next-day connections. Prices and budget are nonnegative integer minor units. Summary medians may include half a minor unit. An empty summary returns null.

Options include currency (USD), minWait (45 minutes), maxWait (240), nonstop (false), budget (unlimited within safe integers), and sort ('price' or 'minutes'). Wait bounds are inclusive. Foreign currencies are excluded. Invalid inputs throw. Results contain ids, via, depart, arrive, wait, minutes, price and currency.

The algorithm indexes departures by airport and checks each possible second leg. Restrict large schedules to a travel window. Fares are additive estimates for independent legs. This does not validate ticketability, airport-specific transfer rules, visas, baggage or fare availability. Do not split a through fare into invented leg prices.
