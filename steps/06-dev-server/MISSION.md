# STEP 06 — dev server · source map · HMR

> 한 줄: 고칠 때마다 손으로 빌드하던 걸 없애고, 디버깅 가능한 개발 환경을 만든다.

## 왜 이걸 하나

지금 개발 흐름은 이렇다: 코드 수정 → `npm run build` → 브라우저 새로고침. 한 글자 고칠 때마다.
게다가 번들에서 에러가 나면 스택 트레이스가 `bundle.js:1:48213` 를 가리킨다. 내가 쓴 코드가 아니다.
그리고 새로고침할 때마다 입력하던 폼, 열어둔 모달, 카운터 상태가 전부 날아간다.

Vite 를 쓸 때 당연했던 것들이 사실은 이 세 가지 장치다. 하나씩 붙인다.

## 배경

**dev server** 는 빌드 결과를 디스크가 아니라 **메모리**에 두고 서빙한다. 그래서 빠르다. `dist/` 를 봐도 파일이 없는 게 정상이다.

**source map** 은 "번들의 이 위치는 원본의 저 위치" 라는 대응표다. 브라우저 devtools 가 이걸 읽어 원본 코드를 보여준다.
`devtool` 옵션 값이 20개 넘게 있는데 이름 규칙만 알면 된다:

```
[inline-|hidden-|eval-][nosources-][cheap-[module-]]source-map
```

- `eval-` : 각 모듈을 `eval()` 로 감싸고 맵을 붙인다 → 리빌드가 빠름 (개발용)
- `cheap-` : 컬럼 정보 없이 줄 번호만 → 더 빠름
- `module-` : loader 를 거치기 **전** 원본까지 되짚는다 (없으면 Babel 이 변환한 코드가 보인다)

개발용으로는 `eval-cheap-module-source-map` 이 무난한 출발점이다. 왜인지는 위 규칙을 조합해보면 나온다.

**HMR(Hot Module Replacement)** 은 바뀐 모듈만 갈아끼운다. 전체 새로고침이 아니라서 **상태가 유지된다.**
다만 webpack 은 "이 모듈이 바뀌었을 때 화면을 어떻게 갱신할지"를 모른다. React 컴포넌트를 어떻게 다시 그릴지는 React 쪽 지식이다. 그래서 `react-refresh` 가 따로 필요하다.

## 할 일

1. 설치한다.
   ```bash
   npm i -D webpack-dev-server
   ```
2. config 에 `devServer` 를 추가한다. 먼저 최소한만 — `port`, `open`. `package.json` 에 스크립트를 추가한다.
   ```json
   "scripts": { "dev": "webpack serve" }
   ```
   `webpack` 과 `webpack serve` 의 차이: 전자는 한 번 빌드하고 끝, 후자는 서버를 띄우고 파일을 지켜본다.
3. `npm run dev` 로 띄우고 코드를 고쳐본다. 자동으로 갱신되는가? 이때 **상태(카운터 값)는 어떻게 되는가?** 지금은 통째로 새로고침(live reload)되고 있을 것이다.
4. `dist/` 를 확인한다. 파일이 없거나 오래된 상태다. 메모리에서 서빙하기 때문이다.
5. **source map 을 붙인다.** 먼저 없는 상태에서 일부러 에러를 던지고(`throw new Error('boom')`) devtools 의 스택 트레이스를 본다. 그다음 `devtool: 'eval-cheap-module-source-map'` 을 넣고 다시 본다. Sources 탭에서 내 `.tsx` 원본이 보이는지, 중단점을 걸 수 있는지 확인한다.
6. **Fast Refresh 를 붙인다.**
   ```bash
   npm i -D react-refresh @pmmmwh/react-refresh-webpack-plugin
   ```
   두 가지를 해야 한다 — Babel 쪽에 `react-refresh/babel` 플러그인을 추가하고, webpack 쪽에 plugin 을 추가한다.
   **왜 양쪽 다 필요한가:** Babel 이 각 컴포넌트에 "나는 이런 컴포넌트다" 하는 표식을 심고, webpack plugin 이 런타임에서 그 표식을 보고 갈아끼운다. 한쪽만 있으면 동작하지 않는다.
   > 주의: react-refresh 관련 설정은 **개발에서만** 켜야 한다. 프로덕션 번들에 들어가면 안 된다. 지금은 `process.env.NODE_ENV` 로 분기해두고, 08에서 config 를 나누면서 정리한다.
7. 카운터를 몇 번 누른 뒤 컴포넌트의 텍스트를 고친다. **숫자가 유지된 채 텍스트만 바뀌면 성공이다.**
8. 라우팅을 쓸 예정이면 `devServer.historyApiFallback: true` 가 왜 필요한지만 확인한다. (없는 경로로 새로고침하면 404 가 나는 문제)

## 깨뜨려보기

- `devtool` 을 `false` 로 두고 에러 스택을 본다. `'source-map'`(느리지만 정확), `'eval'`(맵 없음)과 비교한다.
- Babel 쪽 `react-refresh/babel` 만 빼고 dev server 를 돌린다. 어떻게 되는가?
- 컴포넌트 파일이 아니라 일반 유틸 함수 파일을 고쳐본다. Fast Refresh 가 되는가, 전체 새로고침이 되는가? 왜 그럴까?

## 통과 조건

- [ ] `npm run dev` 로 서버가 뜨고, 저장하면 자동 반영된다
- [ ] devtools 에서 원본 `.tsx` 코드에 중단점을 걸 수 있다
- [ ] 상태를 유지한 채 컴포넌트가 갱신되는 걸 확인했다 (live reload 와의 차이를 봤다)
- [ ] `devtool` 값 두세 개를 비교해봤다

## 확인 질문

개발용과 프로덕션용 `devtool` 값이 왜 달라야 할까? 프로덕션에 `eval-` 계열을 쓰면 뭐가 문제인가?

## 이 스텝에서 다루지 않는 것

- `devServer.proxy`, HTTPS, host 설정 — 필요해질 때 문서를 본다
- HMR API(`module.hot.accept`)를 직접 쓰기 — React 앱에선 react-refresh 가 대신해준다
- 빌드 캐시(`cache: { type: 'filesystem' }`) — 느려지면 그때

## 레퍼런스

- https://webpack.js.org/configuration/dev-server/
- https://webpack.js.org/configuration/devtool/ — 표에 빌드 속도/품질 비교가 있다
- https://webpack.js.org/guides/hot-module-replacement/
- https://github.com/pmmmwh/react-refresh-webpack-plugin#usage
