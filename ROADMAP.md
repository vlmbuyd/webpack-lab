# ROADMAP

목적지: **`npm run build` 하면 브라우저에서 도는 React + TypeScript 앱이 나오는 빌드 환경을, 빈 폴더에서 내 손으로 만들 수 있다.**

가는 길은 11단계다. 각 단계는 "직전 단계에서 실제로 겪은 불편"을 하나씩 없애는 방식으로 이어진다.
그래서 순서를 건너뛰면 그 단계의 도구가 왜 있는지 체감이 안 된다.

## 전체 지도

```
00  번들러가 없으면            ──▶ 왜 번들링이 필요한가
01  webpack 최소 골격          ──▶ entry / output / mode
02  HTML 자동 생성             ──▶ plugin 이란 무엇인가
03  Babel 로 트랜스파일         ──▶ loader 란 무엇인가
04  React 붙이기               ──▶ JSX 는 무엇으로 변환되는가
05  TypeScript 얹기            ──▶ 변환과 타입 검사는 다른 일이다
─────────────────────────────  여기까지: 빌드는 된다
06  dev server / HMR           ──▶ 개발 반복 속도
07  CSS · 이미지 · 폰트         ──▶ JS 아닌 자원 다루기
08  환경 분리                  ──▶ dev / prod 를 나눈다
09  프로덕션 최적화             ──▶ 스플리팅 · 트리셰이킹 · 캐싱
10  졸업                       ──▶ 빈 폴더에서 처음부터 재현
```

## 단계별 요약

각 줄의 "도구" 는 그 스텝에서 **처음 설치하는** 패키지다. 미리 설치하지 않는다.

### 00 — 번들러가 없으면 무슨 일이 생기는가
`<script>` 여러 개로 나눈 코드가 왜 무너지는지 직접 재현한다. 전역 오염, 로드 순서 의존, 조용한 덮어쓰기.
그다음 config 없이 `npx webpack` 을 돌려 번들 내부를 읽는다.
- 도구: `webpack`, `webpack-cli`
- 다루지 않음: 설정 파일 (01에서)

### 01 — webpack 최소 골격
`webpack.config.js` 를 처음 만든다. **entry**(어디서 시작해), **output**(어디에 내놔), **mode**(개발용/배포용) 셋으로 뼈대를 세우고 npm scripts 를 붙인다.
- 도구: (추가 설치 없음)
- 다루지 않음: loader, plugin

### 02 — HTML 을 자동으로 만들기
번들 파일명이 바뀔 때마다 HTML 을 손으로 고치는 문제를 겪고, **plugin** 으로 해결한다. plugin 이 loader 와 어떻게 다른 일을 하는지가 핵심.
- 도구: `html-webpack-plugin`
- 다루지 않음: HTML 안의 이미지·CSS 처리 (07에서)

### 03 — Babel 로 트랜스파일하기
최신 문법으로 짠 코드가 구형 브라우저에서 깨지는 문제. **loader** 라는 개념을 여기서 처음 만난다. 어떤 브라우저까지 지원할지(`browserslist`)를 내가 정하면 Babel 이 거기 맞춰 변환한다.
- 도구: `@babel/core`, `@babel/preset-env`, `babel-loader`
- 다루지 않음: 폴리필 세부 (09에서 다시), TypeScript

### 04 — React 붙이기
JSX 는 브라우저가 모르는 문법이다. Babel 이 이걸 무엇으로 바꾸는지 실제 출력으로 확인한 뒤 React 를 렌더링한다.
- 도구: `react`, `react-dom`, `@babel/preset-react`
- 다루지 않음: 상태 관리, 라우팅 (앱 개발 주제라 이 레포 밖)

### 05 — TypeScript 얹기
"Babel 이 타입을 지워주는 것" 과 "타입이 맞는지 검사하는 것" 은 **다른 일**이다. 이 분리를 이해하는 게 이 스텝의 전부다. 빌드는 Babel 이, 검사는 `tsc --noEmit` 이 맡는다.
- 도구: `typescript`, `@babel/preset-typescript`, `@types/react`, `@types/react-dom`
- 다루지 않음: `ts-loader` / `fork-ts-checker` 는 비교만 하고 채택하지 않는다

### 06 — dev server 와 HMR
지금까지는 고칠 때마다 손으로 빌드했다. `webpack-dev-server` 로 자동화하고, **source map** 으로 디버깅을 되찾고, **react-refresh** 로 상태를 유지한 채 화면만 갱신한다. Vite 에서 공짜였던 것들의 정체.
- 도구: `webpack-dev-server`, `react-refresh`, `@pmmmwh/react-refresh-webpack-plugin`
- 다루지 않음: 프록시, HTTPS 등 서버 옵션 (필요할 때 문서 참조)

### 07 — CSS · 이미지 · 폰트
`import './a.css'` 가 어떻게 동작하는지, 개발과 프로덕션에서 CSS 처리가 왜 달라야 하는지. 이미지는 webpack 5 의 **asset modules** 로 처리한다.
- 도구: `css-loader`, `style-loader`, `mini-css-extract-plugin`
- 다루지 않음: Sass/PostCSS/Tailwind (원리는 같다. 필요하면 마지막에 부록으로)

### 08 — 환경 분리
개발용 설정과 배포용 설정이 충돌하기 시작한다. config 를 common / dev / prod 로 나누고, 환경변수를 번들에 주입하는 방법(`DefinePlugin`)과 경로 별칭(`resolve.alias`)을 붙인다.
- 도구: `webpack-merge`, `cross-env`
- 다루지 않음: 시크릿 관리, `.env` 파일 로딩은 개념만

### 09 — 프로덕션 최적화
먼저 **측정**하고, 그다음 손댄다. 번들 분석 → 코드 스플리팅 → 지연 로딩(`React.lazy`) → 트리 셰이킹 → 압축 → `contenthash` 캐싱.
- 도구: `webpack-bundle-analyzer`
- 다루지 않음: 서버 사이드 렌더링, 모듈 페더레이션

### 10 — 졸업
빈 폴더에서 아무것도 보지 않고 여기까지를 다시 만든다. 막히는 지점이 곧 덜 이해한 지점이다. 마지막에 체크리스트로 자기 점검.
- 도구: 없음
- 산출물: `understanding/` 에 남긴 정리 + 재현한 프로젝트

## 레퍼런스

읽어야 할 순서대로. 전부 지금 읽지 말고, 해당 스텝에서 그때 연다.

| 주제 | 링크 |
| --- | --- |
| webpack 개념 (가장 먼저 읽을 것) | https://webpack.js.org/concepts/ |
| webpack 설정 레퍼런스 | https://webpack.js.org/configuration/ |
| webpack 가이드 (스텝별 예제) | https://webpack.js.org/guides/ |
| asset modules | https://webpack.js.org/guides/asset-modules/ |
| Babel 이란 | https://babeljs.io/docs/ |
| @babel/preset-env | https://babeljs.io/docs/babel-preset-env |
| browserslist | https://github.com/browserslist/browserslist |
| React 없이 JSX 이해하기 | https://react.dev/learn/writing-markup-with-jsx |
| TypeScript + Babel 의 한계 | https://babeljs.io/docs/babel-plugin-transform-typescript#caveats |
| tsconfig 레퍼런스 | https://www.typescriptlang.org/tsconfig |
| React Fast Refresh 플러그인 | https://github.com/pmmmwh/react-refresh-webpack-plugin |
| 코드 스플리팅 | https://webpack.js.org/guides/code-splitting/ |
| 트리 셰이킹 | https://webpack.js.org/guides/tree-shaking/ |
| 캐싱 | https://webpack.js.org/guides/caching/ |
