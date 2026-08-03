# PROGRESS

> 새 세션은 `/start` 로 시작한다. 이 파일이 그 출발점이고, 상세는 `journal/NN-*.md`, 학습자의 정리는 `understanding/NN-*.md`.
> 전체 지도는 `ROADMAP.md`, 진행 규칙은 `CLAUDE.md`.

## 현재 위치

STEP 00 마무리 단계. 번들 내부 구조까지 봤고, 실행 확인 · production 비교 · 확인 질문이 남았다.
그다음 STEP 01(webpack.config.js 처음 만들기)로 넘어간다.

> **레포 방향 전환 (2026-08-03)** — 목표가 "webpack 학습"에서 **"webpack · Babel · TypeScript 로 React 앱 빌드 환경 직접 구성"** 으로 바뀌었다.
> 스텝이 7개 → 11개로 재구성됐고, 앱은 스텝별 폴더가 아니라 **레포 루트에서 누적으로** 자란다. 00에서 한 실습은 `labs/` 로 옮겨 보존했다.

## 지금 프로젝트 상태

- 설치됨: `webpack`, `webpack-cli` (그 외 없음)
- scripts: 없음 (STEP 01에서 `build` 추가 예정)
- 루트에 `src/`, `webpack.config.js` **아직 없음** — STEP 01에서 학습자가 만든다
- 동작하는 것: `labs/00-bundle-anatomy/` 안에서 config 없이 `npx webpack` 빌드

## 스텝 현황

| 스텝 | 상태 | 기록 |
| --- | --- | --- |
| 00 why-bundler | ⚠️ 부분 완료 | [journal](journal/00-why-bundler.md) |
| 01 webpack-skeleton | ⬜ 미시작 | — |
| 02 html-plugin | ⬜ 미시작 | — |
| 03 babel | ⬜ 미시작 | — |
| 04 react | ⬜ 미시작 | — |
| 05 typescript | ⬜ 미시작 | — |
| 06 dev-server | ⬜ 미시작 | — |
| 07 assets | ⬜ 미시작 | — |
| 08 env-split | ⬜ 미시작 | — |
| 09 optimization | ⬜ 미시작 | — |
| 10 graduation | ⬜ 미시작 | — |

## 이어서 시작할 때

1. `labs/00-bundle-anatomy/src/index.js` 의 `console.log(add(1, 2))` 주석을 풀고 다시 빌드 → `node dist/main.js` 로 `3` 이 찍히는지 확인 (통과 조건 "번들이 실행된다")
2. 같은 폴더에서 `npx webpack --mode production` 으로 빌드해 development 출력과 비교 — 파일 크기, 변수 이름, 모듈 창고 구조
3. 확인 질문 답하기: 브라우저가 ESM 을 지원하는데도 번들링하는 이유 3가지. **아직 미답.** 하나도 못 대면 요청 수 · 의존성 해석 · 변환 필요성 쪽으로 힌트
4. `/wrap 00` 으로 마무리
5. STEP 01 시작 — `steps/01-webpack-skeleton/MISSION.md` 할 일 1번, 루트에 `src/index.js` 만들기부터

### 학습자 상태 메모

- Vite 만 써왔고 webpack / Babel 지식은 거의 없다. **아는 것을 전제하지 말 것.**
- 번들링 개념은 처음. 추상적인 질문("어떻게 보이나요")은 잘 안 통했고, 실제로 파일을 만들어 브라우저/터미널로 확인시키니 바로 이해했다. **개념은 항상 실행 가능한 실험으로 바꿔서 제시할 것.**
- 진행 속도를 신경 쓴다. 세부는 직접 설명하고 핵심만 질문한다.
- 명령어·패키지를 시킬 때 **그게 무슨 일을 하는지 한 줄 설명을 반드시 붙여달라**고 명시적으로 요청했다.
- 각 스텝이 너무 깊게 빠지는 걸 경계한다. MISSION 의 "다루지 않는 것" 을 지킬 것.
