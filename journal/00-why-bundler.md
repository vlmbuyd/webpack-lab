# STEP 00 — 번들러가 없으면 무슨 일이 생기는가

- 마무리: 2026-08-03
- 상태: ⚠️ 부분 완료 (번들 실행 확인, production 비교, 확인 질문이 남음)

## 한 줄 요약
번들러 이전의 `<script>` 방식이 왜 무너지는지를 직접 실험해서 확인했고, config 없이 webpack 을 돌려 `dist/main.js` 를 만들어봤다.

## 직접 채운 것
- `labs/00-bundle-anatomy/src/index.js` 에 `import { add } from './math'` 작성 (아직 `console.log(add(1, 2))` 는 주석 상태)

## 학습자가 직접 확인한 것
`labs/00-no-bundler/` 에 HTML + `math.js` + `index.js` 를 만들어 실행:

- `index.js` 에 import 가 없는데도 `add(1, 2)` 가 호출됐다 → 콘솔에서 `window.add` 에 함수가 그대로 들어있는 것을 봤다. 일반 `<script>` 의 최상위 선언은 전역 객체에 붙는다.
- 학습자 답: script 순서를 바꾸면 선언 전에 호출돼서 오류가 난다. (여기에 더해, 의존 순서 정보가 코드가 아니라 HTML 에만 존재한다는 점을 짚어줌)
- `analytics.js` 가 같은 이름 `add` 를 선언하자 `math.js` 것이 조용히 덮어써져 `'광고 붙이는 중'` 이 출력됐다.
- 학습자 답: 브라우저는 에러도 경고도 내지 않는다. 만든 사람은 **런타임에 실제로 실행돼봐야** 망가진 걸 알게 된다.

빌드:
- `npx webpack --mode development` → config 없이도 `dist/main.js` 생성. 입력 `src/index.js`, 출력 `dist/main.js` 가 기본값이라는 것 확인.
- `npx webpack --mode development --devtool false` → 모듈 코드가 `eval("...")` 문자열 밖으로 나와 읽을 수 있는 120줄짜리 번들이 됨.

## 아직 확인 안 한 것
- `console.log` 주석을 풀고 `node dist/main.js` 로 실행 → **번들이 실행된다**는 통과 조건 미확인
- `--mode production` 빌드와 development 출력 비교 (깨뜨려보기 후반부)
- 번들 내부 구조(`__webpack_modules__` 맵 / `__webpack_require__` / entry 즉시 실행)는 설명만 했고 학습자 확인 없음
- 확인 질문("ESM 을 브라우저가 지원하는데도 번들링하는 이유 3가지") 미답

## 진행 방식 변경 (이후 모든 스텝에 적용)
학습자 요청으로 CLAUDE.md 에 항목 추가: 질문은 한 번에 1~2개, 핵심에만. 세부/고난도 내용은 캐묻지 말고 직접 자세히 설명한다. 설정 값을 대신 채워주지 않는 원칙은 유지.

## 다음 세션이 알아야 할 것
- 이 스텝의 실습 파일은 `labs/00-no-bundler/`(script 실험)와 `labs/00-bundle-anatomy/`(config 없는 빌드) 두 곳. 이후 스텝과 무관하다.
- 01 에서 **레포 루트에** 처음 `src/` 와 `webpack.config.js` 를 만든다. 여기서부터 앱은 루트에서 누적으로 자란다.

## 구조 변경 메모 (2026-08-03)
레포 방향이 "React 앱 빌드 환경 직접 구성" 으로 바뀌면서 스텝이 재구성됐다.
이 스텝의 실습물은 `steps/00-no-config/` → `labs/00-bundle-anatomy/`, `scratchpad/no-bundler/` → `labs/00-no-bundler/` 로 이동. `notes.md` 는 폐지되고 `understanding/`(/recall)로 대체됐다.
