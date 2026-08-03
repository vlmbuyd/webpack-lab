# STEP 08 — 환경 분리와 설정 정리

> 한 줄: 하나의 config 안에서 if 문으로 버티던 걸 common / dev / prod 로 나누고, 환경변수와 경로 별칭을 붙인다.

## 왜 이걸 하나

06, 07을 거치면서 config 안에 이런 게 쌓였을 것이다.

- react-refresh 는 개발에서만
- style-loader vs MiniCssExtractPlugin
- devtool 값이 개발/프로덕션에서 달라야 함
- devServer 는 프로덕션에 의미 없음

지금은 `mode === 'development'` 같은 삼항 연산자로 버티고 있다. 항목이 늘수록 **읽을 수 없는 파일**이 된다.
실무 webpack 프로젝트가 config 를 세 개로 나눠두는 이유가 이것이다.

## 배경

**config 를 나누는 방법**은 두 갈래다.

1. `module.exports = (env, argv) => {...}` — 함수로 내보내면 CLI 인자를 받아 분기할 수 있다. 파일은 하나
2. `webpack.common.js` + `webpack.dev.js` + `webpack.prod.js` 를 `webpack-merge` 로 합치기

우리는 2번을 쓴다. 파일을 열었을 때 "이건 개발 전용" 이라는 게 파일명만으로 보이는 게 낫기 때문이다.
`webpack-merge` 는 단순 `Object.assign` 이 아니라 **배열을 이어붙인다.** `plugins` 나 `rules` 를 덮어쓰지 않고 합쳐야 하므로 이 동작이 꼭 필요하다.

**환경변수**는 중요한 함정이 하나 있다. 브라우저에는 `process` 가 없다. Node 전용 객체다.
그런데 우리는 `process.env.NODE_ENV` 를 코드에 쓴다. 어떻게 동작할까?
→ `DefinePlugin` 이 **빌드 시점에 그 문자열을 값으로 치환**한다. 런타임에 읽는 게 아니라 소스 코드가 통째로 바뀌는 것이다.

```js
if (process.env.NODE_ENV !== 'production') { ... }
// 치환 후
if ("development" !== 'production') { ... }   // → 프로덕션에선 조건이 false 로 접히고 블록째 제거된다
```

이래서 라이브러리들이 이 패턴을 쓴다. 개발용 경고 코드가 프로덕션 번들에서 **통째로 사라진다.**
`mode` 를 설정하면 webpack 이 `NODE_ENV` 만큼은 자동으로 정의해준다. 그 외의 값은 내가 정의해야 한다.

> 여기에 넣은 값은 **번들에 그대로 박힌다.** 브라우저에서 열면 누구나 볼 수 있다. API 키 같은 건 절대 넣지 않는다.

## 할 일

1. 설치한다.
   ```bash
   npm i -D webpack-merge
   ```
2. `config/` 폴더를 만들고 파일 셋으로 나눈다.
   - `webpack.common.js` — entry, output, resolve, rules 중 공통, html plugin
   - `webpack.dev.js` — devtool, devServer, react-refresh, style-loader
   - `webpack.prod.js` — devtool(다른 값), MiniCssExtractPlugin, output.clean
   > **주의:** config 파일이 루트가 아닌 하위 폴더로 가면 `__dirname` 기준 경로가 전부 한 칸씩 어긋난다. 첫 빌드에서 반드시 걸린다. 어디를 고쳐야 하는지 에러 메시지로 찾아본다.
3. `package.json` 스크립트를 `--config` 로 갈라준다.
   ```json
   "dev":   "webpack serve --config config/webpack.dev.js",
   "build": "webpack --config config/webpack.prod.js"
   ```
4. 양쪽 다 돌려서 이전과 똑같이 동작하는지 확인한다. **여기서 뭔가 빠뜨리기 쉽다.** dev 에서 CSS 가 안 붙거나, prod 에서 HTML 이 안 생기거나.
5. `DefinePlugin` 으로 값을 하나 주입한다 (`__APP_VERSION__` 이나 `API_BASE_URL` 같은 것). 코드에서 쓰고, **빌드 결과 번들에서 그 자리가 무엇으로 바뀌었는지** 검색해 확인한다.
   - TS 를 쓰면 "그런 이름 없다"는 타입 에러가 난다. `.d.ts` 로 `declare const` 선언을 추가한다. 다시 한 번, 검사와 빌드는 다른 일이다.
6. `resolve.alias` 로 `@` → `src` 별칭을 만든다. `../../../components/Button` 같은 경로를 없애는 게 목적이다.
   - webpack 에게 알려주는 것(`resolve.alias`)과 TypeScript 에게 알려주는 것(`tsconfig.json` 의 `paths`)은 **별개**다. 둘 다 해야 하고, 안 맞으면 한쪽만 에러가 난다. 일부러 한쪽만 설정하고 무슨 일이 생기는지 본다.
7. (선택) `.env` 파일을 읽어 주입하고 싶다면 `dotenv` 로 읽어 `DefinePlugin` 에 넘기면 된다. 개념만 확인하고 넘어가도 좋다.

## 깨뜨려보기

- `webpack-merge` 대신 스프레드(`{...common, ...dev}`)로 합쳐본다. `plugins` 나 `module.rules` 가 어떻게 되는가?
- `DefinePlugin` 값을 `'production'`(따옴표 포함)이 아니라 `production` 으로 넘겨본다. 왜 `JSON.stringify` 로 감싸는지 알게 된다.
- `resolve.alias` 만 설정하고 `tsconfig.paths` 는 빼둔 채 `npm run typecheck` 를 돌린다.

## 통과 조건

- [ ] `npm run dev` 와 `npm run build` 가 각각 다른 config 로 동작하고, 결과가 이전과 같다
- [ ] `DefinePlugin` 으로 주입한 값이 번들에서 **치환된 것**을 확인했다
- [ ] `@/...` 별칭이 빌드와 타입체크 양쪽에서 동작한다
- [ ] webpack-merge 가 왜 필요한지 (스프레드로 안 되는 이유) 말할 수 있다

## 확인 질문

`DefinePlugin` 은 "런타임에 환경변수를 읽는 것"이 아니라 "빌드 타임에 코드를 바꾸는 것"이다. 이 차이가 실제로 어떤 결과를 만드는가? (하나 이상)

## 이 스텝에서 다루지 않는 것

- 시크릿 관리, 배포 파이프라인 — 이 레포 범위 밖
- `EnvironmentPlugin`, `dotenv-webpack` — DefinePlugin 의 편의 래퍼다. 개념만
- 멀티 환경(staging 등) — 방식은 같다

## 레퍼런스

- https://webpack.js.org/guides/production/ — 이 스텝 전체와 거의 같은 흐름
- https://github.com/survivejs/webpack-merge
- https://webpack.js.org/plugins/define-plugin/
- https://webpack.js.org/configuration/resolve/#resolvealias
- https://www.typescriptlang.org/tsconfig/#paths
