#!/bin/sh
# Four player types side by side. Usage: sh check/run.sh [runs]
cd "$(dirname "$0")/.." && npx esbuild check/bots.ts --bundle --platform=node --format=esm --outfile=.shots/bots.mjs --log-level=warning || exit 1
echo "player        length p10/p50/p90    on bus  saved  rescued  deaths  kills  peak  score  cards"
for p in stands clumsy average good; do node .shots/bots.mjs "${1:-60}" $p > ".shots/$p.txt" & done; wait
cat .shots/stands.txt .shots/clumsy.txt .shots/average.txt .shots/good.txt
