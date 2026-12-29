# Wildmap route explorer

Compare nonstop and one-stop itineraries using a small, synthetic flight schedule. This standalone preview works offline. It does not access the live application, use API keys or make bookings.

## Try the explorer

Download [explorer.html](public/explorer.html) using GitHub’s Download raw file button and open it in a browser. Choose San Francisco to New York, leave the minimum connection at 45 minutes and move the budget to $170. The $163 connection through Denver should be the only option. Increase the minimum to 90 minutes and it disappears because the layover is 75 minutes.

## Develop and verify

From the repository root, with Node.js 24 or later and npm:

```sh
cd routes
npm run check
sh scripts/release.sh
```

No install is required. The check verifies that the generated page matches its source and runs the routing and simulated DOM tests. The release script produces a local preview archive, standalone HTML and checksums in dist. It does not publish to a registry.

Use the [module guide](packages/routes/README.md) for the flight leg schema, date handling and fare assumptions. Edit demo/template.html or demo/legs.mjs and run npm run demo to regenerate the page. See [contribution notes](CONTRIBUTING.md) for bug reports.

This preview was developed with Codex. The examples are fictional and do not represent adoption or real fare data.

## License

The contents of this directory are available under the [MIT License](LICENSE). This license does not cover the rest of Wildmap.
