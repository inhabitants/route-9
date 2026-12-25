#!/bin/sh
# Hear the game without the game. Usage: sh check/listen.sh band [meadow|shore|snow|stings] | effects [name]
cd "$(dirname "$0")/.." && mkdir -p .shots && npx esbuild check/listen.ts --bundle --platform=node --format=esm --outfile=".shots/listen-$$.mjs" --log-level=warning && node ".shots/listen-$$.mjs" "$@"; s=$?; rm -f ".shots/listen-$$.mjs"; exit $s
