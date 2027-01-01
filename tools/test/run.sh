#!/bin/bash
# 모든 검사를 동시에 돌린다 (두 묶음, 약 2분). 화면은 tools/test/out에 남는다
cd "$(dirname "$0")" && mkdir -p out && for f in ../../*.js ../../voice/list.js; do node --check "$f" || exit 1; done
python3 -m http.server 8123 -d ../.. >/dev/null 2>&1 & S=$!; sleep 1
rm -f out/*.txt; for G in "sim conn audit live fill fight flow" "bgm ride king slow band fit after"; do P=(); for t in $G; do timeout 90 node $t.js > out/$t.txt 2>&1 || echo "Error: $t 끝까지 못 돌았다" >> out/$t.txt & P+=($!); done; wait "${P[@]}"; done; kill $S 2>/dev/null
for t in conn audit live fight flow bgm ride king slow band fit after; do echo "== $t"; cat out/$t.txt; done; echo "== fill"; grep -c "두번눌러도 같음 true" out/fill.txt; echo "== sim"; grep -vE "^story|^quest" out/sim.txt | cut -c1-90
if grep -lE "ERR|Error|실패" out/*.txt; then echo "오류 있음"; exit 1; else echo "오류 없음"; fi
