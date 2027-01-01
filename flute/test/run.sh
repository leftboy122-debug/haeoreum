#!/bin/bash
# 3탄 검사 (약 2분). 결과는 flute/test/out
cd "$(dirname "$0")" && mkdir -p out && rm -f out/*.txt && for f in ../*.js ../voice/list.js; do node --check "$f" || exit 1; done
python3 -m http.server 8123 -d ../.. >/dev/null 2>&1 & S=$!; sleep 1
go(){ timeout 110 node "$@" || echo "Error: $* 끝까지 못 돌았다"; }
P=(); go conn.js > out/conn.txt 2>&1 & P+=($!); for a in 0,23 23,46 46,68 68,90; do go ../../tools/test/play.js $a flute > out/play$a.txt 2>&1 & P+=($!); done; go flow.js > out/flow.txt 2>&1 & P+=($!); wait "${P[@]}"
P=(); go band.js > out/band.txt 2>&1 & P+=($!); go slow.js > out/slow.txt 2>&1 & P+=($!); go fit.js 0,1,2,5 m > out/fit.txt 2>&1 & P+=($!); go quality.js > out/quality.txt 2>&1 & P+=($!); go after.js > out/after.txt 2>&1 & P+=($!); go shot.js > out/shot.txt 2>&1 & P+=($!); wait "${P[@]}"; kill $S 2>/dev/null
cat out/*.txt; if grep -lE "ERR|Error|실패|404" out/*.txt || ! grep -q "bad 0" out/conn.txt; then echo "오류 있음"; exit 1; else echo "오류 없음"; fi
