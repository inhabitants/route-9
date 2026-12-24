#!/bin/sh
# Bots side by side. Usage: sh check/run.sh [runs] [player|place|lead|trip ...]   (all four groups when none is named)
cd "$(dirname "$0")/.." && mkdir -p .shots && npx esbuild check/bots.ts --bundle --platform=node --format=esm --outfile=.shots/bots.mjs --log-level=warning || exit 1
n="${1:-60}"; [ $# -gt 0 ] && shift; [ $# -eq 0 ] && set -- player place lead trip
echo "                 length p10/p50/p90    on bus  saved  rescued  deaths  kills  peak  score  cards streak"
for g in "$@"; do
  case $g in
    player) set_="stands clumsy average good";;
    place) set_="meadow shore snow";;
    lead) set_="pistol crossbow fists smg flamer rifle coil shotgun launcher medic";;
    trip) set_="clumsy average good";;
  esac
  for p in $set_; do node .shots/bots.mjs "$n" $g $p > ".shots/bot-$g-$p.txt" & done; wait
  for p in $set_; do cat ".shots/bot-$g-$p.txt"; done
done
