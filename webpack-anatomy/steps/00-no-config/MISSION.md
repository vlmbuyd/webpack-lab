# STEP 00 — no config

## 목표
webpack 이 config 없이도 동작한다는 것, 그리고 번들이 실제로 어떻게 생겼는지 눈으로 본다.

## 배경
번들러가 왜 필요한지부터 이해해야 이후 설정의 의미가 보인다.
`script` 태그로 파일을 나눠 넣던 시절의 문제(로드 순서 의존, 전역 스코프 오염)와 모듈 시스템의 등장을 먼저 떠올린다.

## 할 일
1. `src/index.js` 가 `src/math.js` 를 import 하도록 만든다.
2. config 없이 `npx webpack` 을 실행한다.
3. 생성된 `dist` 파일을 직접 연다. `mode` 를 `development` 로 주면 읽기 쉽다.

> 이 스텝만 실행 위치가 다르다. config 가 없으면 webpack 은 **실행한 디렉터리** 기준으로 `./src/index.js` 를 찾는다.
> ```bash
> cd steps/00-no-config
> npx webpack --mode development
> ```

## 깨뜨려보기
- `dist` 출력에서 `__webpack_require__` 를 찾아 모듈들이 어떻게 하나의 맵으로 묶이고 순서가 해결되는지 읽는다.
- `mode` 를 `production` 으로 바꿔 다시 빌드하고 출력이 어떻게 달라지는지 비교한다.

## 통과 조건
- [ ] `dist` 번들이 생성되고 실행된다.
- [ ] 번들 안에서 각 모듈이 어떻게 감싸여 있는지 한 곳을 짚어 설명할 수 있다.

## 확인 질문
브라우저가 이제 ESM 을 지원하는데도 번들링을 하는 이유를 3가지 댈 수 있는가.

---

이 스텝에는 `webpack.config.js` 가 없다. 없는 상태를 겪는 것이 이 스텝의 내용이다.
config 는 01 스텝에서 처음 만든다.
