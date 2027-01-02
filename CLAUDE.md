# 해오름 다섯나라 작업 안내

## 원칙
- 이 게임은 오리지널이다. 이름, 이야기, 인물, 그림, 지도, 음악을 다른 게임에서 가져오지 않는다. 장르와 역사 속 나라 이름만 쓴다.
- 사용자는 한국어로 이야기한다. 답과 게임 글, 커밋 글은 한국어로 쓴다.
- 빌드 단계가 없다. `main`에 바로 올린다. PR은 사용자가 달라고 할 때만 만든다.
- 옛 저장이 계속 열려야 한다. 저장 칸을 새로 만들면 값이 없을 때도 돌아가게 한다 (`ui.js`의 `valid`, `newSave`).
- 모든 파일이 한 전역 공간을 쓴다. 새 이름이 겹치지 않는지 확인한다. 순서: data, story, art, atlas, (atlas2), army, sprites, world, fx, gods, game, bgm, scene, edit, ui, steps, war, acts, worldmap.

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

## 2탄 「새벽지기」 (`dawn/`)
- 주소는 `/dawn/`. 본편의 코드를 베껴 따로 고친 것이라 서로 영향을 주지 않는다. 저장 칸은 `haeoreum2-`로 시작한다. 그림은 `dawn/img`에 있는 것(`atlas2.js`의 `OWN`)을 먼저 쓰고, 없으면 본편의 `img/`를 쓴다.
- 이야기는 `dawn/story.js`에 15장, 메인 퀘스트 58개로 있다. 1~11장은 신화 시대, 12~15장은 기원전 109~108년 한나라와의 싸움이다. `L`은 굴의 레벨, `boss`는 우두머리, `k`는 특별한 싸움(`kingAct`). 장면은 `dawn/scene.js`의 `SCENES`.
- 새벽지기 길동무는 `MATE0`~`NIGHT0`장 사이에 따라다닌다 (`game.js`의 `mates`). `NIGHT0`~`NIGHT1`장 사이는 아침이 멈춘 세상이라 어둡고 눈이 쌓인다 (`isNight`).
- 그림은 GPT 플러스 구독으로 Codex CLI에서 만들었다 (API 요금 없음). 로그인: `codex login --device-auth`, 허용할 주소는 `auth.openai.com`, `chatgpt.com`. 시트는 1448 x 1086, 자홍 바탕으로 받는다. 묶기: `python3 tools/pack2.py 구간...`, 그리고 `merge`.
- 녹음은 `dawn/voice`에 모든 줄이 있다. 해설 견본은 `voice/open_6.mp3`. 견본은 2~30초여야 한다. 새벽지기와 갓 쓴 상인은 같은 사람이라 `dawn/art-src/ref_merchant.mp3`를 견본으로 준다. 대사를 고치면 그 줄을 다시 녹음한다.
- 들짐승은 `SP` 78~113, 굴 우두머리는 114~119이고 땅마다 `LANDSP`에 적는다. 원본은 `n1`~`n14`, 묶기는 `wild`. 말 탄 옷은 `ride`.
- 검사: `dawn/test/run.sh`. 이야기 전체를 해 보는 것은 `node tools/test/play.js 0,60 dawn`, 장면 모음은 `node dawn/test/scene.js`.

## 메인 퀘스트 (세 편 공용)
- `steps.js`(퀘스트)와 `war.js`(큰 싸움터)는 세 게임이 함께 읽는다. 고치면 세 편을 모두 검사한다.
- 이야기는 게임마다 `story.js`에 있다: 본편 15장 60개, 2탄 15장 58개, 3탄 18장 90개. `CHAP`은 장 이름, `ST`는 한 줄이 퀘스트 하나다. 일의 꼴: `t` 사람 만나기, `h` 들에서 사냥, `f`+`n` 성 안에서 찾기, `d` 굴 우두머리, `w` 큰 싸움터. `sc`가 있으면 마친 뒤 그 장면이 나온다.
- 퀘스트를 끼워 넣거나 빼면 저장이 어긋난다. 그때는 `STEPV`를 올리고 `STEPMAP`을 옛 번호에서 새 번호로 잇는 표로 바꾼다. 늘어나기 전 저장은 `steps.js`의 `begin`이 옮긴다. 시험: `node tools/test/save.js`.
- 싸움터는 `WARS`: `push`는 깃발을 빼앗으며 밀기, `hold`는 `sec`초 버티기, `al` 우리 군사, `fo` 적, `boss` 적장. 진 뒤에는 다시 할 수 있고, 지도에서 지난 싸움을 다시 한다.
- 들에서 하는 일은 `acts.js`에 있다: `u` 이름난 적(`sp` 몸), `g` 지키며 걷기(`gn` 사람 수), `l` 불 밝히기(`n`곳). 자동 사냥도 이 일을 알아서 한다.
- 싸움터마다 다른 점은 `WARS`의 칸으로 정한다: `mood`(빛깔, 날씨, 밤, 연기), `fire` 불화살 간격, `siege` 공성차, `rally` 반격 횟수(`rn`, `rs` 말), `civ` 피난민, `horse` 깃발마다 기병, `fog` 안개, `wall` 성벽 자리. 새 싸움은 서로 겹치지 않게 섞는다.
- 그림 지도는 `worldmap.js`, 그림은 `img/worldmap.webp`. 성을 더하면 `MAPAT`에 자리(백분율)를 적는다.
- 이야기를 듣는 퀘스트에서 사람은 마친 뒤의 말(`x`)을 제 말로 한다. `b`는 할 일 안내라 사람 입으로 나오지 않는다. 장면 `x번호`는 늘린 퀘스트의 장면이다.
- 처음부터 끝까지 해 보기: `node tools/test/play.js 시작,끝 폴더`(폴더는 `.`, `dawn`, `flute`). 레벨 흐름: `node tools/test/level.js 폴더`.

## 3탄 「만파식적」 (`flute/`)
- 주소는 `/flute/`, 저장 칸은 `haeoreum3-`. 642~682년, 삼국통일을 배경으로 한 완결편이다. 어느 나라도 나쁜 편으로 그리지 않는다. 주인공은 나라 없는 북지기라 늘 서라벌에서 시작한다(`HOMEN`).
- 벗은 한별(신라 화랑), 다루(백제 장인), 솔매(고구려 궁수). 함께 걷는 때는 `flute/game.js`의 `MATES`에 퀘스트 번호로 적혀 있다.
- 군사와 밤의 무리는 `SP` 60~100이고 그림 묶음은 `flute/img/f_*`, 자리표는 `army.js`다. 본편 싸움터도 이것을 쓴다. 2탄의 고조선 군사는 `dawn` `SP` 120~122.
- 그림 묶기: `python3 tools/pack3.py army|gen|night|mate|cast|prop|own|pic` 뒤에 `merge`. 원본은 `flute/art-src`, 통그림은 `pic_이름.webp`.
- 녹음은 `flute/voice`에 모든 줄이 있다. 검사: `flute/test/run.sh`.

## 아직 못 한 것
- 실제 아이폰에서 속도와 메모리를 확인하지 못했다. 흉내 측정은 `node dawn/test/phone.js 주소`. 땅 조각은 `groundNext`가 미리 그리고, 다 본 이야기 그림은 `dropPics`가 내려놓고, 끊기면 `qTick`이 선명도를 낮춘다.

## 새 게임 「천부인」 (`cheonbu/`)
- 해오름과 상관없는 다른 게임이다. 현대 한국의 역사 추리 모험. 주소는 `/cheonbu/`, 저장 칸은 `cheonbu-save`. 파일은 ES 모듈이고 해오름 코드를 쓰지 않는다.
- 줄거리: 복원사 윤하람이 사라진 백무진 교수의 단서를 쫓아 단군신화가 기록임을 밝힌다. 반전 둘: 하람은 단군의 마지막 후손이고, 늘 곁에 있던 야간 경비원 한 씨 할아버지가 살아 있는 환웅이다. 2장은 강화 참성단.
- 지킬 것: 다빈치 코드와 라그나로크의 인물, 줄거리, 그림을 가져오지 않는다. 단서마다 `k`로 실제 역사(fact)와 지어낸 이야기(made)를 구분해 보여 준다. 실제 종교와 단체를 악당으로 쓰지 않는다.
- `core.js` 입체 무대(three.js, `lib/`)와 종이 인형, 길찾기. `maps.js` 무대 셋. `story.js` 대본과 단서, `LINK`는 수첩에서 이어지는 짝. `puzzles.js` 수수께끼 넷. `game.js` 진행(`GOAL` 순서가 할 일). `sound.js` 음악과 녹음.
- 사람 시트는 5방향 x 4동작(`art-src/s_*.webp`, 자홍 바탕). 묶기: `python3 tools/pack_cb.py`. 녹음 이름은 `대본이름_번호.mp3`라 대사를 끼워 넣으면 번호가 밀린다. 하람 목소리 견본은 `art-src/ref_haram.mp3`.
- 2~6장은 `chapters.js`가 정한다: `goals`(깃발, 할 일, 갈 곳), `th`(살펴볼 것과 `do` 차례), `links`(수첩 짝), `foes`(숨기). 무대는 `maps2.js`. 새 수수께끼는 `puzzles.js`의 order, tiles, beam, bells, lamps, dial, dots이고 값만 준다. 빛 판은 `beams.js`(답이 있는 것만 골라 둠).
- 줄기: 2장 마니산(방울, 증조할머니 윤서옥) → 3장 반구대(칼, 범의 후손 범이수) → 4장 첨성대(교수의 배신) → 5장 태백산(웅녀의 꿈, 하람이 마지막 후손) → 6장 박물관(환웅의 정체, 끝맺음 둘).
- 저장에 `ch`가 장 번호다. 없으면 1장. 열린 장은 `cheonbu-max`.
- 플레이어는 반드시 다음에 갈 곳을 알아야 한다: 할 일 단추를 누르면 걸어가고(`guide`, `target`), 바닥에 길이 보이고, 수수께끼는 눈대중으로 맞으면 풀린다.
- `dress.js`는 무대 소품과 깃발에 따라 바뀌는 것(돌문, 빠지는 물, 빛기둥). `relics.js`는 유물 도감 48점(알려진 실제 역사로 썼고, 2027년 1월에 단서와 도감 전체를 백과사전, 유네스코, 기사로 대조했다. 학설이 갈리는 것은 갈린다고 적는다). 말하는 사람이 무대에 없으면 `cast`가 걸어 들어오게 한다. 표정은 `chapters.js`의 `EMO`.
- 도감은 `cheonbu-relic`, 소리 설정은 `cheonbu-sound`에 저장. 다음 에피소드 구상은 `cheonbu/EPISODES.md`.
- 소품을 놓은 뒤에는 `node cheonbu/test/reach.js`로 모든 것이 걸어갈 수 있는 곳인지 본다.
- 에피소드 2~9의 처음 만든 장은 7~22장이다. `episodes.js`(장, 단서, `EPS` 묶음), `lines.js`(대본, 첫 글자가 말하는 사람이고 숫자는 표정), `maps3.js`(무대), `puzzles2.js`(활쏘기, 노래, 춤, 고르기, 베 짜기, 기억의 길). 에피소드의 첫 장은 처음부터 열려 있다.
- 무대의 새 장치: `gates` 돌문, `lights` 깃발로 켜지는 불, `q`와 `mode`는 모습(크기, 낮밤) 바꾸기, `duo`와 `who`는 둘이 번갈아 움직이기, `day`는 낮 풀밭 밝기. 할 일 단추는 `plan`이 모습을 바꿔 가며 가는 길까지 찾는다.
- 에피소드의 줄기: 점 아홉 개의 지도, 온새재단 차연(딸 하나를 잃음), 돌아가지 않은 이들(알영, 유화, 허황옥, 세오녀, 달래, 설문대, 마고, 바리), 9편에서 환웅이 떠난다. 태백산이 첫 점이라 나정은 둘째 점이다.
- `lines.js`의 `>` 줄은 무대 지시(사람 나타나기, 걷기, 옷 바꾸기, 카메라)다. 다음 말에 붙으므로 녹음 번호가 밀리지 않는다. 이야기할 때는 `flank`가 인물을 화면에서 나란히 세운다. 무대의 `swap`은 깃발에 따라 바뀌는 소품이다.
- 단서의 표시는 셋이다: `fact` 실제 역사, `tale` 전해 오는 이야기(신화와 설화), `made` 지어낸 이야기. 신화를 실제 역사로 적지 않는다.
- 화면을 장마다 훑어보기: `SHOT=1 node cheonbu/test/hand.js 장번호`가 `test/out/p장_번호.jpg`로 남긴다.
- **에피소드마다 여섯 장이다.** 장 번호(1~54)는 저장에 쓰는 이름일 뿐이고 차례는 `episodes.js`의 `EPS`가 정한다. 번호를 바꾸지 말고 `EPS`에서 자리만 옮긴다. 끝낸 장은 `cheonbu-done`에 적고, 옛 `cheonbu-max`도 읽는다.
- 23~54장은 `more.js`에 있다. `M` 무대, `T` 들어설 때의 말, `P` 사람, `X` 놀이, `G` 모으기, `F` 숨기, `R` 그림 이야기, `L` 수첩 잇기를 차례로 적으면 할 일과 자리가 저절로 만들어진다. 무대는 `gen.js`가 씨앗과 땅 꼴(`TH`)로 짓는다.
- 새 장을 더하면 `node cheonbu/test/more.js`로 모든 할 일이 걸어갈 수 있는 곳인지, 빠진 단서가 없는지 본 뒤 `hand.js`로 끝까지 해 본다.
- 구 실장은 재단의 이인자로 2, 5, 8, 9편에 나온다. 9편 53장에서 이름을 되찾고 떠난다.
- 1~9편의 모든 대사를 녹음했다. 대사를 고치면 그 줄을 다시 녹음한다. 녹음이 없는 대사는 기기의 한국어 목소리로 읽는다. 녹음할 줄을 뽑는 법은 대본 열쇠(`b장_차례`)와 줄 번호를 잇는 것이다.
- 새 놀이에는 검사용 `bot()`이 있어야 `hand.js`가 할 수 있다.
- **진행이 되는지는 손으로 하는 검사로 본다: `node cheonbu/test/hand.js 장번호`** (0은 1장 처음부터). 순간 이동이나 코드로 푸는 검사는 진짜 막힘을 놓친다.
- 검사: `node cheonbu/test/play.js`(처음부터 끝까지), `touch.js`(터치, 숨기 난이도), `shot.js`(화면). 서버 8123번.

## 「황제의 서고」 (`seogo/`)
- 천부인의 두 주인공이 사라진 보물과 기록을 쫓는 새 게임. 아홉 편, 편마다 여섯 장. 지금은 1편 「황제의 예금」만 있다. 구상과 지킬 것은 `cheonbu/SEASON2.md`.
- 주소는 `/seogo/`, 저장 칸은 `seogo-save`, `seogo-done`. 폴더에는 `index.html`, 아이콘, 매니페스트만 있다. 쪽이 `<base href="../cheonbu/">`로 천부인의 엔진과 그림, 녹음을 함께 쓰고 `window.BOOK='seogo'`로 갈래를 탄다 (`game.js`의 `B2`). **엔진을 고치면 두 게임을 모두 검사한다.**
- 대본은 `cheonbu/seogo.js`. 장 번호는 편 x 100 + 장(101~106). 새 편을 만들면 `EPS2`에 더하고 `SOON`에서 뺀다. 쓰는 법은 `more.js`와 같고, 편 끝에 `Q('truth',{a 기록, c 모르는 것, b 상상})`을 꼭 둔다.
- 새 놀이는 `puzzles3.js`: lens(감식등), judge(증거 저울), cipher(암호 원판), wire(전신), truth. 배 몰기 `boat`는 `me`, `ob`, `u`, `ok`로 인력거나 탈출로 바꿔 쓴다.
- 과거 무대(`old:1`)에서는 도진 대신 칠호(서단영)가 함께 걷는다. 칠호 목소리 견본은 `cheonbu/art-src/ref_seven.mp3`. 견본 주소는 github.io여야 한다 (raw 주소는 받지 않는다).
- 지킬 것: 실제 인물(고종, 헐버트)의 말은 지어낸 것임을 truth에 밝힌다. 실제 무덤은 보물 자리로 쓰지 않는다. 학설이 갈리면 결론을 단정하지 않는다.
- 검사: `BOOK=seogo node cheonbu/test/more.js`, `BOOK=seogo node cheonbu/test/hand.js 101`.
