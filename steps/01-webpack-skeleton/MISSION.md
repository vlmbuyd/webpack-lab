# STEP 01 — webpack 최소 골격

> 한 줄: `webpack.config.js` 를 처음 만들고 entry / output / mode 로 뼈대를 세운다.

## 왜 이걸 하나

00에서 webpack 은 config 없이도 돌았다. 기본값이 있기 때문이다.
하지만 기본값은 "src/index.js 로 시작해서 dist/main.js 로 내놔" 하나뿐이다.
입구를 여러 개 두거나, 출력 위치·파일명을 바꾸거나, 배포용으로 압축하려면 **내가 말해줘야 한다.** 그 대화 창구가 config 파일이다.

## 배경

webpack 설정은 결국 함수 하나에 넘기는 **객체**다. 이 스텝에서 채우는 세 가지는 이렇게 읽으면 된다.

| 옵션 | 질문 | 기본값 |
| --- | --- | --- |
| `entry` | 어디서부터 따라가? | `./src/index.js` |
| `output` | 결과를 어디에 무슨 이름으로 놔? | `./dist/main.js` |
| `mode` | 개발용이야 배포용이야? | `production` (경고 뜸) |

`mode` 는 단순한 플래그가 아니라 **여러 기본 설정을 한 번에 켜는 프리셋**이다.
`development` 는 빌드를 빠르게 하고 읽기 쉬운 출력을, `production` 은 압축과 트리 셰이킹을 자동으로 켠다. 09에서 그 내용물을 뜯어본다.

## 할 일

여기서부터 **레포 루트가 곧 앱**이다. `src/` 를 루트에 만든다.

1. `src/index.js` 를 만든다. 다른 파일 하나(`src/utils/greet.js` 정도)를 import 해서 화면 또는 콘솔에 뭔가 출력하게 한다. 내용은 아무래도 좋다. import 가 있는 게 중요하다.
2. 루트에 `webpack.config.js` 를 만든다. Node 가 읽는 파일이므로 `module.exports = { ... }` 형태다(CommonJS).
3. `mode` 부터 채운다. `development` 로 두고 빌드해서 경고가 사라지는지 본다.
   ```bash
   npx webpack
   ```
4. `entry` 를 채운다. 기본값과 같은 경로로 명시해도 좋다. **명시했을 때와 안 했을 때 결과가 같다**는 걸 확인하는 게 목적이다.
5. `output` 을 채운다. `path` 는 반드시 **절대 경로**여야 한다. Node 의 `path.resolve(__dirname, ...)` 를 쓴다.
   - `__dirname` = 지금 이 config 파일이 있는 디렉터리
   - 왜 절대 경로여야 하는지: 상대 경로는 "어디를 기준으로"가 애매해서 webpack 이 아예 거부한다. 에러를 한 번 보고 가면 좋다.
6. `output.filename` 을 `bundle.js` 같은 다른 이름으로 바꿔 빌드하고, `dist/` 에 뭐가 생겼는지 본다. **이전 `main.js` 가 남아있는가?** 이게 02의 시작점이 된다.
7. `package.json` 에 스크립트를 추가한다.
   ```json
   "scripts": { "build": "webpack" }
   ```
   `npm run build` 가 `npx webpack` 과 뭐가 다른지: npm 은 `node_modules/.bin` 을 PATH 에 넣고 실행한다. 즉 전역 설치 없이 로컬 버전이 실행된다.
8. `dist/` 는 빌드 산출물이므로 git 에 올리지 않는다. 루트 `.gitignore` 에 이미 있는지 확인한다.

## 깨뜨려보기

- `entry` 를 없는 파일(`./src/nope.js`)로 바꿔 빌드한다. 에러 메시지의 **첫 줄**이 무엇을 말하는가?
- `output.path` 를 상대 경로 `'dist'` 로 바꿔본다. webpack 이 뭐라고 하는가?
- `mode` 를 지우고 빌드한다. 어떤 경고가 뜨고, 출력은 어떻게 달라지는가?

## 통과 조건

- [ ] `npm run build` 로 내가 정한 위치·이름의 번들이 생성된다
- [ ] `entry` / `output` / `mode` 각각이 무엇을 정하는지 한 줄로 말할 수 있다
- [ ] `output.path` 에 `path.resolve(__dirname, ...)` 를 쓰는 이유를 말할 수 있다
- [ ] 깨뜨려보기 3개를 다 해봤다

## 확인 질문

`mode: 'production'` 으로 바꾸면 webpack 이 나 대신 무엇을 해주나? (하나 이상)

## 이 스텝에서 다루지 않는 것

- `entry` 를 여러 개 두는 멀티 엔트리 — 개념만 알고 넘어간다
- `output.publicPath` — 06(dev server), 09(배포)에서 필요해질 때
- `[contenthash]` 같은 파일명 치환 — 09에서
- loader / plugin — 02, 03에서

## 레퍼런스

- https://webpack.js.org/concepts/entry-points/
- https://webpack.js.org/concepts/output/
- https://webpack.js.org/configuration/mode/
- https://webpack.js.org/guides/getting-started/
