# STEP 03 — Babel 로 트랜스파일하기

> 한 줄: 최신 문법을 구형 브라우저용으로 바꾸는 과정을 통해 **loader** 개념을 익힌다.

## 왜 이걸 하나

지금 번들은 내가 쓴 JS 를 거의 그대로 담고 있다. 즉 `?.`, `??`, `async/await`, 클래스 필드 같은 최신 문법이 그대로 나간다.
최신 크롬에선 잘 돌지만, 지원해야 할 브라우저가 그걸 모르면 **런타임에 SyntaxError** 로 죽는다. 빌드는 성공했는데 사용자 화면만 하얘지는, 제일 나쁜 종류의 실패다.

그리고 04에서 쓸 JSX 는 아예 **자바스크립트 문법이 아니다.** 그걸 처리할 통로를 여기서 먼저 만든다.

## 배경

**loader** 는 webpack 이 파일을 읽어들일 때 통과시키는 변환기다.
webpack 자체는 JS/JSON 만 이해한다. 그 외의 것(또는 그 외 문법)은 loader 가 "webpack 이 이해할 수 있는 JS" 로 바꿔줘야 한다.

```js
module: {
  rules: [
    { test: /\.js$/, use: 'some-loader' }   // .js 로 끝나는 파일은 이 변환기를 통과시켜라
  ]
}
```

`test`(어떤 파일에), `use`(무엇을 통과시킬지), `exclude`(제외할 것) 세 가지가 기본이다.

이번에 설치할 세 패키지의 역할이 각각 다르다. 이 구분이 이 스텝의 핵심이다.

| 패키지 | 역할 |
| --- | --- |
| `@babel/core` | 변환 엔진 본체. 코드를 파싱하고 다시 써낸다 |
| `@babel/preset-env` | **무엇을 어디까지 바꿀지 정하는 규칙 묶음.** 타깃 브라우저를 보고 필요한 변환만 고른다 |
| `babel-loader` | webpack 과 Babel 을 잇는 어댑터. webpack 이 넘긴 파일을 Babel 에 태우고 결과를 돌려준다 |

## 할 일

1. **문제부터 본다.** `src/` 코드에 최신 문법을 하나 넣는다 (`const x = obj?.a ?? 'default'` 같은 것). 빌드하고 `dist/` 번들에서 그 문법이 **그대로 남아있는지** 확인한다.
2. 설치한다.
   ```bash
   npm i -D @babel/core @babel/preset-env babel-loader
   ```
3. Babel 설정 파일을 만든다. 루트에 `babel.config.json`(또는 `.js`) 하나. `presets` 에 `@babel/preset-env` 를 넣는다.
   > `.babelrc` 와 `babel.config.*` 는 적용 범위가 다르다. 프로젝트 루트 전체에 적용하려면 `babel.config.*` 를 쓴다. 모노레포가 아니면 큰 차이는 없다.
4. webpack config 에 `module.rules` 를 추가하고 `.js` 파일에 `babel-loader` 를 건다. `exclude: /node_modules/` 를 넣는다 — **왜 넣는지** 생각해보고 넣을 것. (힌트: 라이브러리는 이미 변환돼 있고, 개수가 수만 개다)
5. 빌드하고 번들을 다시 연다. 1번에서 넣은 문법이 무엇으로 바뀌었는가?
6. **타깃을 내가 정한다.** `package.json` 에 `browserslist` 필드를 추가한다.
   ```json
   "browserslist": ["> 0.5%", "last 2 versions", "not dead"]
   ```
   그다음 `"chrome 120"` 처럼 아주 최신만 남기도록 바꿔 빌드하고, `"ie 11"` 을 넣어 빌드해서 **출력 코드가 어떻게 달라지는지** 비교한다. Babel 이 무작정 다 바꾸는 게 아니라 **타깃에 없는 문법만 바꾼다**는 걸 눈으로 본다.
   ```bash
   npx browserslist       # 지금 설정이 실제로 어떤 브라우저를 가리키는지 목록으로 출력
   ```
7. 문법 변환과 **API 부재**는 다른 문제라는 걸 확인한다. `Promise`, `Array.prototype.at`, `Object.groupBy` 같은 건 문법이 아니라 함수다. Babel 이 이걸 자동으로 만들어주지 않는다. 해결책(폴리필, `core-js`)은 개념만 듣고 09로 미룬다.

## 깨뜨려보기

- `exclude: /node_modules/` 를 지우고 빌드해서 시간을 비교한다.
- `babel.config.json` 의 `presets` 를 빈 배열로 만들고 빌드한다. 에러가 나는가, 아니면 변환이 안 된 채 통과하는가? (Babel 은 preset 없이도 "아무것도 안 하는 변환"을 성공적으로 수행한다 — 조용한 실패의 예)
- `test: /\.js$/` 를 `/\.jsx$/` 로 바꿔 빌드한다. 어떻게 되는가?

## 통과 조건

- [ ] 번들 안에서 최신 문법이 구문법으로 바뀐 것을 확인했다
- [ ] `browserslist` 를 바꾸면 출력이 달라지는 것을 확인했다
- [ ] loader 가 무엇이고 `test` / `use` / `exclude` 가 각각 무엇을 정하는지 말할 수 있다
- [ ] "문법 변환"과 "없는 API 채우기"가 다른 문제라는 걸 설명할 수 있다

## 확인 질문

`@babel/preset-env` 에 타깃을 아무것도 안 알려주면 Babel 은 어떻게 동작할까? (그리고 그게 왜 문제일까?)

## 이 스텝에서 다루지 않는 것

- 폴리필 / `core-js` / `useBuiltIns` 옵션 — 09에서
- `@babel/plugin-transform-runtime` — 09에서
- Babel 캐시(`cacheDirectory`) — 06에서 빌드가 느려지면
- SWC, esbuild-loader 같은 대체 트랜스파일러 — 언급만

## 레퍼런스

- https://webpack.js.org/concepts/loaders/
- https://webpack.js.org/loaders/babel-loader/
- https://babeljs.io/docs/babel-preset-env
- https://github.com/browserslist/browserslist#query-composition
- https://babeljs.io/repl — 왼쪽에 코드를 붙이면 변환 결과가 바로 보인다. 이 스텝에서 제일 유용한 도구.
