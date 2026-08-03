# STEP 04 — React 붙이기

> 한 줄: JSX 가 무엇으로 변환되는지 눈으로 확인하고, 화면에 React 컴포넌트를 띄운다.

## 왜 이걸 하나

지금까지 만든 건 "JS 를 번들링하는 환경"이다. 여기에 React 를 얹으면 무엇이 더 필요한지가 이 스텝이다.
답은 하나다 — **JSX 는 자바스크립트가 아니다.** 브라우저도 webpack 도 `<div>` 를 코드 안에서 만나면 문법 오류로 본다. 이걸 JS 로 바꿔줄 사람이 필요하고, 그게 03에서 만들어둔 Babel 통로다.

## 배경

`<h1>hi</h1>` 는 Babel 을 통과하면 함수 호출로 바뀐다. 어떤 함수인지는 **런타임 모드**에 따라 다르다.

| 모드 | 변환 결과 | 파일 상단에 `import React` |
| --- | --- | --- |
| `classic` (옛날) | `React.createElement(...)` | **필요하다** |
| `automatic` (React 17+, 기본으로 쓸 것) | `jsx(...)` — Babel 이 import 를 자동 삽입 | 필요 없다 |

옛날 코드/블로그에서 모든 파일 맨 위에 `import React from 'react'` 가 있는 이유가 이것이다. 지금은 `automatic` 이 표준이라 안 써도 된다.

그리고 여기서 **dependencies 와 devDependencies 의 구분**이 처음 의미를 갖는다.
`react`, `react-dom` 은 앱 코드에 실제로 포함돼 사용자 브라우저에서 실행된다 → `dependencies`.
Babel, webpack 은 빌드할 때만 쓰인다 → `devDependencies`.

## 할 일

1. 설치한다. **`-D` 가 붙는 것과 안 붙는 것을 구분**해서 친다.
   ```bash
   npm i react react-dom              # 앱 런타임에 들어간다
   npm i -D @babel/preset-react       # 빌드할 때만 쓴다
   ```
2. `babel.config.json` 의 `presets` 에 `@babel/preset-react` 를 추가한다. 옵션으로 `runtime: "automatic"` 을 명시한다.
   > 최신 버전은 automatic 이 기본값이지만, 명시해두면 나중에 이 설정을 읽는 사람이 헷갈리지 않는다.
3. `.jsx` 확장자를 쓸 거라면 두 곳을 고쳐야 한다. **두 곳 다 고치기 전에 한 곳만 고치고 빌드해서 에러를 보는 걸 권한다.**
   - webpack `module.rules` 의 `test` 정규식
   - `resolve.extensions` — `import App from './App'` 처럼 확장자 없이 import 할 때 webpack 이 뭘 붙여볼지 목록. 기본값에 `.jsx` 는 없다.
4. `src/App.jsx` 를 만들고 아주 단순한 컴포넌트를 export 한다. 버튼과 `useState` 카운터 정도면 06에서 HMR 확인할 때 유용하다.
5. `src/index.js` 에서 React 18+ 방식으로 마운트한다. `react-dom/client` 의 `createRoot` 를 쓴다. 02에서 만든 `public/index.html` 의 `<div id="root">` 가 여기서 쓰인다.
   > `ReactDOM.render` 는 React 18에서 제거 예정으로 경고가 뜬다. 검색하면 아직 옛 코드가 많다.
6. 빌드하고 `dist/index.html` 을 브라우저로 열어 동작을 확인한다.
7. **변환 결과를 직접 본다.** `dist` 번들에서 내 컴포넌트를 찾아 JSX 가 무엇으로 바뀌었는지 확인한다. 또는 https://babeljs.io/repl 에 컴포넌트를 붙여넣고 preset-react 를 켜본다.

## 깨뜨려보기

- `@babel/preset-react` 를 잠깐 빼고 빌드한다. 에러 메시지가 어디를 가리키는가? (`Unexpected token <` 계열 — 파서가 JSX 를 모른다는 뜻)
- `resolve.extensions` 를 지우고 `import App from './App'` 로 빌드한다. `Module not found` 가 왜 나는지 설명해본다.
- `runtime` 을 `"classic"` 으로 바꾸고 `import React` 없이 빌드한다. 무슨 일이 생기는가?

## 통과 조건

- [ ] 브라우저에서 React 컴포넌트가 렌더링되고 상호작용(카운터 등)이 동작한다
- [ ] 번들 또는 Babel REPL 에서 JSX 의 변환 결과를 직접 봤다
- [ ] `dependencies` 와 `devDependencies` 를 왜 나눴는지 이 프로젝트 기준으로 설명할 수 있다
- [ ] `resolve.extensions` 가 무엇을 하는지 말할 수 있다

## 확인 질문

`react` 는 `dependencies`, `babel-loader` 는 `devDependencies` 다. 그런데 결국 **둘 다 빌드 결과물에는 영향을 준다.** 그럼 기준은 정확히 뭘까?

## 이 스텝에서 다루지 않는 것

- 라우팅, 상태관리, 스타일링 — 앱 개발 주제. 이 레포는 빌드 환경만 다룬다
- HMR / Fast Refresh — 06에서 (지금은 고칠 때마다 수동 빌드가 정상이다)
- TypeScript — 05에서

## 레퍼런스

- https://babeljs.io/docs/babel-preset-react
- https://react.dev/blog/2020/09/22/introducing-the-new-jsx-transform — automatic runtime 이 왜 생겼나
- https://react.dev/reference/react-dom/client/createRoot
- https://webpack.js.org/configuration/resolve/#resolveextensions
