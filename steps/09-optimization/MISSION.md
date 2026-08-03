# STEP 09 — 프로덕션 최적화

> 한 줄: 먼저 **측정**하고, 그다음 스플리팅 · 지연 로딩 · 트리 셰이킹 · 캐싱을 하나씩 붙인다.

## 왜 이걸 하나

지금 `npm run build` 결과는 번들 하나다. React 까지 들어있으니 이미 100KB 를 훌쩍 넘는다.
사용자는 **첫 화면에 필요 없는 코드까지 전부 받은 뒤에야** 화면을 본다. 그리고 코드 한 글자만 고쳐도 파일 전체를 다시 받는다.

다만 순서가 중요하다. **측정 없이 최적화하면 뭘 고쳤는지 모른다.** 이 스텝은 측정으로 시작한다.

## 배경 — 다섯 가지 도구

| 기법 | 무엇을 줄이나 | 핵심 |
| --- | --- | --- |
| **코드 스플리팅** | 첫 로딩 용량 | 번들을 여러 조각(chunk)으로 나눈다 |
| **지연 로딩** | 첫 로딩 용량 | 지금 안 쓰는 조각은 나중에 받는다 (`import()`) |
| **트리 셰이킹** | 전체 용량 | 어디서도 쓰지 않는 export 를 제거한다 |
| **압축(minify)** | 전체 용량 | 공백·주석 제거, 이름 단축 |
| **캐싱** | 재방문 로딩 | 안 바뀐 파일은 다시 안 받게 한다 |

몇 가지는 `mode: 'production'` 에 이미 포함돼 있다. **이미 켜져 있는 것과 내가 해야 할 것을 구분하는 게 이 스텝의 절반이다.**

- 자동: 압축(Terser), 트리 셰이킹(`usedExports`), `NODE_ENV` 정의, 모듈 ID 최적화
- 내가 할 것: 어디를 나눌지, 무엇을 지연 로딩할지, 파일명 해시 전략

**트리 셰이킹**엔 전제가 있다. ESM(`import`/`export`)이어야 정적 분석이 가능하다. CommonJS(`require`)는 조건부 호출이 가능해서 못 턴다.
그리고 모듈을 그냥 import 만 해도 부작용(전역 등록, 스타일 주입)이 있을 수 있어서 webpack 은 함부로 지우지 않는다. `package.json` 의 `"sideEffects": false` 가 "이 패키지엔 그런 거 없다"는 선언이다. CSS import 가 있다면 `["*.css"]` 처럼 예외를 줘야 한다 — **여기서 CSS 가 통째로 사라지는 사고가 흔하다.**

**캐싱**의 핵심은 `[contenthash]` 다. 파일 내용을 해시로 만들어 이름에 넣으면, 내용이 안 바뀐 파일은 이름도 그대로 → 브라우저가 캐시를 재사용한다. 바뀌면 이름이 달라져 새로 받는다. HTML 은 plugin 이 알아서 새 이름을 참조한다(02의 값).

## 할 일

1. **측정 먼저.**
   ```bash
   npm i -D webpack-bundle-analyzer
   ```
   prod config 에 붙이고 빌드한다. 브라우저에 열리는 지도에서 **무엇이 제일 큰지** 확인한다. 지금 숫자를 어딘가 적어둔다. 이후 모든 변경은 이 숫자와 비교한다.
   > `stats: 'detailed'` 또는 `--json` 출력도 같이 보면 좋다.
2. **캐싱부터.** `output.filename` 을 `[name].[contenthash].js` 로 바꾼다.
   - 빌드 → 아무 컴포넌트나 한 글자 수정 → 다시 빌드. 파일명이 바뀌었는가?
   - 아무것도 안 고치고 다시 빌드하면 이름이 그대로인가?
3. **벤더 분리.** `optimization.splitChunks` 로 `node_modules` 를 별도 chunk 로 뺀다.
   - 왜 나누나: React 는 거의 안 바뀌는데 내 코드는 매일 바뀐다. 한 파일에 있으면 내 코드를 고칠 때마다 React 도 다시 받게 된다.
   - 분리한 뒤 다시 2번의 실험을 한다. **벤더 파일의 해시가 유지되는가?**
4. **지연 로딩.** 컴포넌트 하나를 `React.lazy(() => import('./Heavy'))` 로 바꾸고 `<Suspense>` 로 감싼다.
   - 빌드하면 `dist/` 에 chunk 파일이 하나 더 생긴다.
   - devtools Network 탭을 열고 그 컴포넌트를 띄우는 동작을 한다. **그 순간 파일이 요청되는 걸** 눈으로 본다. 이게 이 스텝에서 제일 인상적인 장면이다.
   - `import(/* webpackChunkName: "heavy" */ './Heavy')` 로 이름을 붙여본다.
5. **트리 셰이킹 확인.** 함수 두 개를 export 하는 모듈을 만들고 하나만 import 한다. 프로덕션 번들에서 안 쓴 함수 이름을 검색한다. 사라졌는가?
   - `package.json` 에 `"sideEffects"` 를 추가한다. CSS 가 사라지지 않는지 반드시 확인한다.
6. **압축 확인.** `mode: 'production'` 이 이미 Terser 를 켜두고 있다. `optimization.minimize: false` 로 꺼서 크기를 비교해본다. 무엇이 얼마나 줄어드는지 감을 잡는 게 목적이다.
   - `console.log` 제거 같은 옵션은 `TerserPlugin` 을 직접 넣어야 커스터마이즈된다. 필요하면 그때.
7. **폴리필** (03에서 미룬 것). `@babel/preset-env` 의 `useBuiltIns: 'usage'` + `core-js` 로 **실제로 쓴 API 만** 폴리필을 넣는다.
   ```bash
   npm i core-js
   ```
   - `core-js` 는 `-D` 가 아니다. 왜일까? (앱 런타임에 들어가니까)
   - `'entry'` 와 `'usage'` 의 차이, 넣기 전후 번들 크기를 비교한다.
   - browserslist 를 최신 브라우저만으로 좁히면 폴리필이 사라지는 것도 확인한다.
8. 1번의 숫자와 최종 숫자를 비교하고, **무엇이 얼마나 줄었는지** 기록한다.

## 깨뜨려보기

- `"sideEffects": false` 를 넣은 채 CSS import 만 있는 파일을 만든다. 스타일이 사라지는가?
- `[contenthash]` 를 쓰면서 `output.clean` 을 끄고 여러 번 빌드한다. `dist/` 가 어떻게 되는가?
- `splitChunks` 설정을 극단적으로 (`chunks: 'all', minSize: 0`) 줘본다. chunk 가 몇 개가 되고, 그게 오히려 왜 나쁜가?

## 통과 조건

- [ ] 최적화 전후 번들 크기를 숫자로 비교했다
- [ ] Network 탭에서 지연 로딩된 chunk 가 **필요한 순간에** 요청되는 걸 확인했다
- [ ] 코드를 수정해도 벤더 chunk 의 해시가 유지되는 걸 확인했다
- [ ] `mode: 'production'` 이 이미 해주는 것과 내가 설정한 것을 구분해 말할 수 있다

## 확인 질문

`[contenthash]` 가 캐싱에 왜 필요한가? `[hash]` 나 고정 파일명을 쓰면 무엇이 문제가 되나?

## 이 스텝에서 다루지 않는 것

- 서버 사이드 렌더링, 모듈 페더레이션
- `TerserPlugin` 세부 옵션, `CssMinimizerPlugin` — 필요할 때
- 이미지 최적화(`image-minimizer-webpack-plugin`) — 언급만
- prefetch / preload 힌트 — 여유 있으면 `webpackPrefetch` 만 맛보기

## 레퍼런스

- https://webpack.js.org/guides/code-splitting/
- https://webpack.js.org/guides/lazy-loading/
- https://webpack.js.org/guides/tree-shaking/
- https://webpack.js.org/guides/caching/
- https://webpack.js.org/plugins/split-chunks-plugin/
- https://babeljs.io/docs/babel-preset-env#usebuiltins
- https://react.dev/reference/react/lazy
