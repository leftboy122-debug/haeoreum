# 해오름 다섯나라 작업 안내

## 원칙
- 이 게임은 오리지널이다. 이름, 이야기, 인물, 그림, 지도, 음악을 다른 게임에서 가져오지 않는다. 장르와 역사 속 나라 이름만 쓴다.
- 사용자는 한국어로 이야기한다. 답과 게임 글, 커밋 글은 한국어로 쓴다.
- 빌드 단계가 없다. `main`에 바로 올린다. PR은 사용자가 달라고 할 때만 만든다.
- 옛 저장이 계속 열려야 한다. 저장 칸을 새로 만들면 값이 없을 때도 돌아가게 한다 (`ui.js`의 `valid`, `newSave`).
- 모든 파일이 한 전역 공간을 쓴다. 새 이름이 겹치지 않는지 확인한다. 순서: data, art, atlas, sprites, world, fx, gods, game, bgm, scene, edit, ui.

## 올리기 전
```bash
python3 tools/stamp.py
```
파일 주소에 판 번호를 새로 붙인다. 빼먹으면 GitHub Pages가 기억해 둔 옛 파일과 섞여 게임이 멈출 수 있다. claude.ai 쪽에는 판 번호를 뺀 `index.html`을 올린다.

## 고친 뒤 검사
```bash
tools/test/run.sh
```
Playwright와 Chromium이 필요하다. `conn`의 bad 0, `audit`의 빈 목록, `fill`의 6, 마지막 "오류 없음"이 정상이다. 걷는 모습은 `node tools/test/rig.js`로 그린다 (서버가 8123번에서 돌고 있어야 한다).

## 그림
- 원본 시트는 `art-src/`, 게임이 쓰는 묶음은 `img/`, 자리표는 `atlas.js`(자동 생성, 손으로 고치지 않는다).
- 시트를 바꾸면 그 구간만 다시 묶고 합친다. 필요한 것: `pip install numpy pillow scipy opencv-python-headless`
```bash
python3 tools/pack.py hero0
python3 tools/pack.py merge
```
- 구간: `hero0`~`hero5`(직업), `folk`(마을 사람, 가게 주인), `mobs`(몬스터, 보스, 짐승), `gods`, `scene`(건물, 나무, 소품), `icons`, `fx`(효과, 풀꽃), `tex`(바닥, 첫 화면), `cast`(장면의 큰 인물), `drum`(북과 찢는 장면, 어둠 그림), `ride`(말), `fit..`(옷 벌).
- 시트 이름: `n0m`은 직업 0 남자 걸음(앞, 옆, 뒤 x 4), `a`는 공격, `b`는 전투 자세, `w`는 키 기준, `npc`/`g`/`walk2`는 마을 사람, `mob`은 서 있는 몬스터, `x`/`y`는 몬스터 동작, `shop`/`shopb`는 가게 주인, `sk`는 기술 아이콘.
- 그림을 받는 동안에는 옛 그림(`art.js`가 코드로 그린 것)을 보이지 않는다. 받는 중이면 빈 그림(`BLANK`)을 두고, 장소를 옮길 때는 `holdArt`가, 이야기 컷은 `shotReady`가 그림이 다 올 때까지 가린다. 12초가 지나도 안 오면 그때만 옛 그림을 쓴다. 확인: `node tools/test/slow.js`.
- 앞뒤 걸음은 `walkRig`가 두 다리를 따로 움직여 만든다. 다리 위치는 `RIGH`(직업)와 `RIGV`(마을 사람)에 있다.
- 새 그림은 돈이 드는 외부 서비스로 만든다. 만들기 전에 값과 장수를 사용자에게 알린다.

## 이야기 장면
- `scene.js`의 `SCENES`에 대본이 있다. `open`은 오프닝, `begin`은 새 캐릭터, `c0`~`c14`는 각 장, `after`는 엔딩 뒤의 예고(갓 쓴 상인), `rise`는 승급, `n0`~`n6`은 나라 도착이다. 컷의 뜻은 `playScene` 위의 설명을 본다.
- `n0`~`n6`은 나라에 처음 갔을 때 나오는 역사와 지금 형편이다 (`HIST`). 역사 이야기는 널리 전하는 건국 이야기만 쓰고, "그러나 지금"부터가 이 게임의 이야기다. 대사를 고치면 녹음도 다시 만들어야 한다.
- 음성은 `voice/장면_컷번호.mp3` 녹음을 튼다. 있는 녹음은 `voice/list.js`에 적는다. 여자 성주는 끝에 `f`가 붙는다. 녹음이 없으면 기기의 한국어 목소리로 읽는다. 새 녹음의 해설 목소리는 `voice/open_6.mp3`를 견본으로 준다.
- 모든 컷을 한 장으로 보기: `node tools/test/scene.js` (가로 화면은 `node tools/test/scene.js all w`), 결과는 `tools/test/out/scene.jpg`.
- 인물의 `walk`는 보폭만큼 실제로 걷는다. 컷에 `go`를 주면 땅이 뒤로 흐른다. `ride0m`은 말 탄 전사 남자다. `vk`는 컷 번호 대신 쓸 녹음 이름이다. `pic`은 통그림(`img/이름.webp`).
- 큰 인물 그림은 `python3 tools/pack.py cast`로 묶는다.

## 말과 전투 걸음
- `S.horse`는 말을 가졌는지, `S.hon`은 저절로 탈지, `P1.ride`는 지금 탔는지다 (`game.js`의 `canRide`, `horseTick`). 그림은 `rideSpr`이 말(`H..`)과 사람(`R..`)을 안장에 맞춰 겹친다. 묶음은 `ride`, 원본은 `horse`, `horse2`, `ridem`, `ridef`.
- 전투 중 걸음은 무기를 쥔 `w` 원본에서 뽑은 `..k` 그림이다. 확인: `node tools/test/ride.js`, 결과는 `tools/test/out/ride.png`.

## 옷과 승급의 모습
- `outfit(S)`이 입은 갑옷의 레벨로 옷 벌을 고른다: `A` 무명옷(11레벨 아래이거나 맨몸), 빈 글자는 직업 옷, `D` 명품 갑옷(60부터), `C` 승급한 영웅. 그림 이름은 `h0mAdw0`처럼 벌 글자가 끼어든다. 색은 `dyed`가 갑옷 재질(`DYE`), 승급 단계(`TDYE`), 무기 재질(`BDYE`)로 물들인다.
- 원본은 `o직업성별_벌`(7 x 5칸, 33동작)과 `ride성별_벌`. 묶기: `python3 tools/pack.py fit0m` … `fit5f`, `fitride`, 그리고 `merge`. 새 벌을 그릴 때는 `art-src/ref/`의 견본을 주고 옷만 바꾸라고 한다. 견본은 `tools/outfit_ref.py`가 만든다.
- 확인: `node tools/test/fit.js 0,1 f`, 결과는 `tools/test/out/fit.png`.

## 레벨 던전
- `data.js`의 `LVD`. 던전 번호 `d` 10~18이 10대~90대이고 어느 성에서 들어가도 같다. 화면은 `ui.js`의 `PN.lvd`, 첫 승리 보상은 `game.js`의 `bandWin`. 시험: `node tools/test/band.js`.

## 시리즈 구상
- 전편과 후속편 구상은 `SERIES.md`에 있다.

## 그믐왕
- 최종 악당은 땅 밑의 대왕이다. 뿔 왕관, 엄니 난 검은 탈, 갈라진 흑요석 몸, 어깨의 깨진 북, 보랏빛 불. 정체는 북장이(딸의 아버지)다. 기준 그림은 `art-src/kingn`이다. 갓 쓴 그림자(`Cmer0`)는 아침을 사들이는 부하 상인이다.
- 14장과 15장의 던전 마지막 층에서 나온다 (`game.js`의 `enter`, `kingAct`). 그림은 `m59`, 묶음은 `king`. 등장 장면은 `king1`, `king2`. 시험: `node tools/test/king.js`.
- 그의 목소리 `open_4`, `c1_2`는 낮춘 소리를 겹쳐 만들었다.

## 음악
- `bgm.js`가 코드로 작곡하고 연주한다. 곡 이름의 첫 글자가 곳이다: `t` 성, `f` 들, `d` 던전, `b` 보스, `s` 바다, `r` 시련, `c` 이야기 장면. 뒤의 번호가 씨앗이라 같은 곳은 늘 같은 곡이다.
- 나라의 음계, 장단, 악기는 `NB`에 있다. `node tools/test/bgm.js t0,d3`은 곡의 크기를 재고 `tools/test/out/bgm_*.wav`로 남긴다.

## 아직 못 한 것
- 실제 아이폰에서 속도와 메모리를 확인하지 못했다.
- 나그네(마을 사람 11번)의 뒷모습은 예전 걸음이다.
