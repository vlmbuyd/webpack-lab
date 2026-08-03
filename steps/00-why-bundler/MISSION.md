# STEP 00 — 번들러가 없으면 무슨 일이 생기는가

> 한 줄: `<script>` 여러 개로 나눈 코드가 왜 무너지는지 재현하고, config 없이 webpack 을 돌려 번들 내부를 읽는다.

## 왜 이걸 하나

Vite 든 webpack 이든, 번들러는 "없으면 생기는 문제"를 없애려고 존재한다.
그 문제를 겪어보지 않으면 앞으로 나올 모든 설정이 그냥 외울 것들이 된다. 여기서 딱 한 번 겪고 간다.

## 배경

브라우저는 원래 `<script src="...">` 로 파일을 순서대로 읽었다. 이때:

- 각 파일의 최상위 선언이 **전역 객체(window)에 그대로 붙는다** → 이름이 겹치면 조용히 덮어써진다
- **의존 순서 정보가 코드가 아니라 HTML 에만 있다** → 순서를 바꾸면 깨진다
- 파일이 늘수록 **요청 수가 늘어난다**

`<script type="module">` 로 ESM 을 쓰면 앞의 두 개는 해결된다. 그런데도 번들러를 쓰는 이유가 이 스텝의 확인 질문이다.

## 할 일

실습 파일은 `labs/00-no-bundler/` 와 `labs/00-bundle-anatomy/` 에 있다. (본 앱은 STEP 01 부터 만든다.)

1. `labs/00-no-bundler/` — 일반 `<script>` 3개로 나눈 페이지를 브라우저로 열고, 콘솔에서 다음을 확인한다.
   - `window.add` 에 함수가 그대로 들어있다 (전역 오염)
   - script 순서를 바꾸면 무엇이 깨지는가
   - 다른 파일이 같은 이름 `add` 를 선언하면 어떻게 되는가 — 브라우저는 경고를 하는가?
2. `labs/00-bundle-anatomy/` 로 이동해 config 없이 빌드한다.
   ```bash
   npx webpack --mode development
   ```
   `webpack.config.js` 가 없으면 webpack 은 **실행한 디렉터리** 기준으로 `./src/index.js` 를 찾고 `./dist/main.js` 에 내놓는다. 이게 기본값이다.
3. 생성된 `dist/main.js` 를 연다. `--devtool false` 를 함께 주면 `eval("...")` 로 감싸이지 않아 읽기 쉽다.
   ```bash
   npx webpack --mode development --devtool false
   ```
4. 번들 안에서 세 가지를 찾아 짚는다.
   - `__webpack_modules__` — 모듈들이 담긴 **객체(창고)**. 키가 파일 경로다.
   - `__webpack_require__` — import 를 대신하는 **함수**. 창고에서 꺼내 실행하고 결과를 캐싱한다.
   - 맨 아래 — entry 모듈을 **즉시 실행**하는 부분.
5. `node dist/main.js` 로 실행해서 실제로 동작하는지 확인한다.

## 깨뜨려보기

- `--mode production` 으로 다시 빌드하고 development 출력과 비교한다. 파일 크기, 변수 이름, 모듈 창고 구조가 어떻게 달라졌는가.
- `import` 경로에서 파일명을 오타 내고 빌드해본다. 에러 메시지가 **빌드 시점에** 나온다는 점을 확인한다. (`<script>` 방식은 런타임까지 몰랐다)

## 통과 조건

- [ ] `<script>` 방식의 문제 3가지를 직접 재현해서 봤다
- [ ] `dist` 번들이 생성되고 `node dist/main.js` 로 실행된다
- [ ] 번들 안에서 각 모듈이 어떻게 감싸여 있는지 한 곳을 짚어 설명할 수 있다
- [ ] production 빌드와 development 빌드의 차이를 눈으로 봤다

## 확인 질문

브라우저가 이제 ESM(`<script type="module">`)을 지원하는데도 번들링을 하는 이유를 3가지 댈 수 있는가.

## 이 스텝에서 다루지 않는 것

- `webpack.config.js` — 01에서 처음 만든다
- loader, plugin, 최적화 — 전부 나중
- 번들러의 내부 구현(AST 파싱, 의존성 그래프 알고리즘) — 원리만 알면 충분하다

## 레퍼런스

- https://webpack.js.org/concepts/ — Why webpack, 핵심 개념 5가지
- https://webpack.js.org/concepts/why-webpack/
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules — ESM 이 무엇을 해결했나
