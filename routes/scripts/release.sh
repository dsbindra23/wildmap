#!/bin/sh
set -eu
npm run check
mkdir -p dist
npm pack ./packages/routes --pack-destination dist --ignore-scripts
cp public/explorer.html dist/
(cd dist && shasum -a 256 explorer.html *.tgz > SHA256SUMS && shasum -a 256 -c SHA256SUMS)
