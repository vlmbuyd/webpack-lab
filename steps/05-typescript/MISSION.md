# STEP 05 — TypeScript 얹기

> 한 줄: "타입을 지우는 일"과 "타입이 맞는지 검사하는 일"은 다른 일이다. 이 분리를 이해하고 각각 담당을 정한다.

## 왜 이걸 하나

Vite 를 쓸 땐 `.tsx` 파일을 만들면 그냥 됐다. 그래서 대부분 **TS 가 빌드에서 무슨 일을 하는지 모른 채** 쓴다.
사실 여기엔 서로 다른 두 작업이 섞여 있고, 도구 선택도 거기서 갈린다.

1. **변환(transpile)** — `const x: number = 1` 에서 `: number` 를 떼서 브라우저가 읽을 JS 로 만든다
2. **타입 검사(type check)** — `const x: number = 'hi'` 가 틀렸다고 알려준다

Babel 은 1번만 한다. **2번은 아예 못 한다.** 파일 하나씩만 보기 때문에 다른 파일의 타입을 알 수 없어서다.
그래서 이 구성에서는 검사를 `tsc` 에게 따로 맡긴다. 이게 요즘 표준 구성이고, 이 스텝에서 이해할 전부다.

## 배경

선택지가 셋 있다. 우리는 A 를 쓰지만 나머지도 왜 존재하는지는 알아둔다.

| 방식 | 변환 | 타입 검사 | 특징 |
| --- | --- | --- | --- |
| **A. babel + `tsc --noEmit`** (채택) | Babel | 별도 스크립트 | 빠르다. 검사와 빌드가 분리돼 있어 빌드가 타입 오류로 안 막힌다 |
| B. `ts-loader` | tsc | 빌드 중에 함께 | 느리다. 타입 오류가 나면 빌드가 실패한다 |
| C. `ts-loader` + `fork-ts-checker-webpack-plugin` | tsc | 별도 프로세스 | B 의 속도 문제를 병렬로 완화 |

A 의 트레이드오프를 반드시 알고 갈 것: **`npm run build` 는 타입이 틀려도 성공한다.** 검사는 내가 따로 돌리거나 CI 가 돌려야 한다. 공짜가 아니다.

또 Babel 이 파일 단위로만 보기 때문에 못 하는 것들이 있다. `const enum`, 구식 `namespace`, 그리고 타입만 import 한 걸 값 import 로 착각하는 문제. 이건 `isolatedModules: true` 로 미리 막는다 — "파일 하나만 봐도 안전하게 변환 가능한 코드만 쓰겠다"는 선언이다.

## 할 일

1. 설치한다.
   ```bash
   npm i -D typescript @babel/preset-typescript @types/react @types/react-dom
   ```
   - `typescript` — `tsc` 명령. 여기서는 **검사 전용**으로 쓴다
   - `@babel/preset-typescript` — Babel 이 타입 구문을 **지우기만** 하게 해준다
   - `@types/*` — React 의 타입 정의. 라이브러리 본체엔 타입이 없어서 따로 받는다
2. `tsconfig.json` 을 만든다. `npx tsc --init` 으로 뼈대를 만들면 주석이 잔뜩 붙어있다. 다음 항목은 **왜 그 값인지 알고** 채운다.
   - `"jsx"` — JSX 를 어떻게 다룰지. 우리는 변환을 Babel 이 하니 `"react-jsx"` 또는 `"preserve"` 중 무엇이 맞을지 생각해본다
   - `"isolatedModules": true` — 위 배경 참고
   - `"noEmit": true` — **파일을 만들지 마라.** 검사만 할 거니까
   - `"strict": true` — 처음부터 켜는 게 낫다
   - `"moduleResolution"`, `"target"`, `"lib"` — 무엇을 하는지 한 줄씩 확인
3. `babel.config.json` 의 `presets` 에 `@babel/preset-typescript` 를 추가한다.
4. webpack config 두 곳을 고친다. `module.rules` 의 `test` 와 `resolve.extensions` 에 `.ts`, `.tsx` 를 넣는다. (04에서 한 것과 같은 작업이다)
5. `src` 의 파일을 `.tsx` / `.ts` 로 바꾸고 props 에 타입을 붙인다. entry 경로도 같이 바뀐다는 걸 잊지 말 것.
6. 빌드한다. 동작하는가?
7. **이제 핵심.** 일부러 타입 오류를 낸다 (`<Counter start="hello" />` 처럼).
   ```bash
   npm run build       # 성공하는가?
   ```
   성공한다면 그 이유를 스스로 설명해본다. 그다음 검사 스크립트를 추가한다.
   ```json
   "scripts": { "typecheck": "tsc --noEmit" }
   ```
   `npm run typecheck` 로 오류가 잡히는지 확인한다.
8. `.d.ts` 가 무엇인지 확인한다. `node_modules/@types/react/index.d.ts` 를 잠깐 열어본다. 구현 없이 타입만 있는 파일이다.

## 깨뜨려보기

- `isolatedModules: true` 상태에서 `const enum` 을 써본다. 무엇이 알려주는가?
- 타입만 쓰는 import 를 `import type` 없이 쓰고 빌드해본다 (`import { SomeType } from './types'`). 언제 문제가 되고 왜 `import type` 을 권장하는지 확인한다.
- `tsconfig.json` 에서 `noEmit` 을 지우고 `npx tsc` 를 돌린다. `src/` 옆에 뭐가 생기는가? (그리고 왜 우리는 그게 필요 없는가)

## 통과 조건

- [ ] `.tsx` 로 쓴 React 앱이 브라우저에서 동작한다
- [ ] `npm run typecheck` 로 타입 오류가 잡힌다
- [ ] **빌드는 통과하는데 타입 오류가 남아있는 상태**를 직접 만들어봤고, 왜 그런지 설명할 수 있다
- [ ] Babel 방식과 ts-loader 방식의 차이를 한 문장으로 말할 수 있다

## 확인 질문

빌드가 타입 오류를 무시하고 성공하는 게 **장점이자 단점**이다. 실제 팀 프로젝트라면 이걸 어디서 막아야 할까?

## 이 스텝에서 다루지 않는 것

- `ts-loader` / `fork-ts-checker-webpack-plugin` 실제 적용 — 비교만 한다
- 고급 타입, 제네릭 등 TS 언어 자체 — 이 레포는 빌드 환경만
- ESLint 연동 — 빌드와 별개 주제
- `paths` 별칭 — 08에서 webpack `resolve.alias` 와 같이 다룬다

## 레퍼런스

- https://babeljs.io/docs/babel-plugin-transform-typescript#caveats — Babel 이 못 하는 것 목록. 짧으니 꼭 읽을 것
- https://www.typescriptlang.org/tsconfig/#isolatedModules
- https://www.typescriptlang.org/tsconfig/#jsx
- https://www.typescriptlang.org/docs/handbook/babel-with-typescript.html
