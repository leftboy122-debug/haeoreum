# 해오름 다섯나라

옛 한국 다섯 나라를 배경으로 한 오리지널 도트 액션 RPG입니다. 설치나 빌드 없이 브라우저에서 돌아갑니다.

## 실행

```bash
python3 -m http.server 8000
```

그다음 브라우저에서 `http://localhost:8000`을 엽니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html`, `style.css` | 화면 틀과 모양 |
| `data.js` | 나라, 성, 직업, 기술, 몬스터, 퀘스트, 이야기 |
| `art.js` | 도트 그림을 그리는 코드 |
| `world.js` | 성, 들, 던전, 바다 지도 만들기 |
| `game.js` | 전투, 이동, 그리기, 소리 |
| `ui.js` | 창, 대화, 상점, 저장, 조작 |
| `font/` | Galmuri 글꼴 (SIL Open Font License, `font/OFL.txt`) |

계정 저장은 claude.ai 안에서만 됩니다. 다른 곳에서 열면 그 브라우저에만 저장됩니다.
