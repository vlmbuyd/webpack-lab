# STEP 10 — 졸업: 빈 폴더에서 재현

> 한 줄: 아무것도 보지 않고 처음부터 다시 만든다. 막히는 지점이 곧 덜 이해한 지점이다.

## 왜 이걸 하나

09까지 왔으면 설정 파일은 완성돼 있다. 하지만 "따라 만든 것"과 "만들 수 있는 것"은 다르다.
실제 프로젝트에서는 빈 폴더와 요구사항만 주어진다. 그 상황을 여기서 한 번 겪어둔다.

## 할 일

1. `labs/graduation/` 을 만들고 거기서 **처음부터** 시작한다. `npm init -y` 부터.
2. **기존 config 를 열지 않는다.** 막히면 순서는 이렇다.
   - 먼저 에러 메시지를 읽는다
   - 그다음 공식 문서를 본다
   - 그래도 안 되면 `understanding/` 의 내 정리를 본다
   - 마지막에 기존 config 를 본다 — 그리고 **무엇을 보러 갔는지 기록한다.** 그게 약한 지점이다
3. 목표는 다음이 전부 동작하는 상태다.
   - [ ] `npm run dev` — dev server, Fast Refresh, source map
   - [ ] `npm run build` — 프로덕션 번들, contenthash, CSS 분리, 벤더 분리
   - [ ] `npm run typecheck` — 타입 검사
   - [ ] `.tsx` 로 쓴 React 컴포넌트, CSS, 이미지 import
   - [ ] 컴포넌트 하나는 지연 로딩
4. 다 되면 소요 시간과 **막혔던 지점 목록**을 기록한다.

## 자기 점검 체크리스트

각 항목을 보고 **막힘없이 설명되면 통과**다. 더듬거리면 그 스텝의 `understanding/` 을 다시 본다.

**번들링**
- [ ] 번들러가 없으면 무슨 문제가 생기나
- [ ] entry / output / mode 는 각각 무엇을 정하나
- [ ] `mode: 'production'` 이 자동으로 켜는 것 3가지

**변환**
- [ ] loader 와 plugin 의 차이
- [ ] loader 배열이 실행되는 방향
- [ ] Babel 과 tsc 의 역할 분담. 왜 나눴나
- [ ] browserslist 를 바꾸면 무엇이 달라지나
- [ ] 문법 변환과 폴리필의 차이

**React**
- [ ] JSX 는 무엇으로 변환되나. automatic runtime 이 뭘 바꿨나
- [ ] Fast Refresh 가 동작하려면 왜 Babel 쪽과 webpack 쪽 둘 다 설정해야 하나

**개발 환경**
- [ ] dev server 는 결과물을 어디에 두나
- [ ] source map 이 없으면 무엇이 불편한가. `eval-cheap-module-source-map` 의 각 조각은 무슨 뜻인가
- [ ] HMR 과 전체 새로고침의 차이

**자원**
- [ ] `import './a.css'` 를 하면 실제로 무슨 일이 일어나나
- [ ] 개발과 프로덕션에서 CSS 처리가 왜 달라야 하나
- [ ] asset modules 의 네 가지 type

**환경 · 최적화**
- [ ] `DefinePlugin` 은 런타임인가 빌드 타임인가. 그래서 뭐가 달라지나
- [ ] 트리 셰이킹이 동작하려면 무엇이 전제돼야 하나. `sideEffects` 는 왜 필요한가
- [ ] `[contenthash]` 가 캐싱에 왜 필요한가
- [ ] 벤더 chunk 를 분리하는 이유

**전체**
- [ ] Vite 가 이 중 무엇을 대신해주고 있었나. 그리고 Vite 는 어떻게 다르게 하나 (esbuild / 브라우저 네이티브 ESM)

## 마무리

- `/recall` 로 전체를 한 번 관통해서 정리한다. `understanding/10-summary.md` 가 실제 프로젝트에서 꺼내 볼 문서가 된다.
- 실제 프로젝트로 옮길 때 이 레포에서 그대로 가져갈 것과, 프로젝트 사정에 맞게 다시 판단할 것을 구분해 적어둔다.

## 레퍼런스

- https://webpack.js.org/configuration/ — 이제 목차 전체를 훑어보면 대부분 아는 이름일 것이다
- https://vite.dev/guide/why.html — Vite 가 webpack 의 무엇을 문제로 봤는지. 지금 읽으면 다르게 읽힌다
