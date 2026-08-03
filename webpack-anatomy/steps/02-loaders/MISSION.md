# STEP 02 — loaders

## 목표
webpack 이 JS 외의 자원과 신문법을 어떻게 처리하는지 로더 개념으로 이해한다.

## 배경
webpack 은 기본적으로 JS 와 JSON 만 안다. 그 밖의 것(최신 문법, CSS, 이미지)은 로더가 변환해서 넣어준다.
로더는 "파일 하나를 변환"하는 단위다.

## 할 일 (하나씩, 순서대로)
1. `babel-loader` 와 `@babel/preset-env` 로 최신 문법을 변환한다. `browserslist` 설정이 변환 범위를 어떻게 결정하는지 연결한다.
2. 폴리필: 문법 변환과 API 보충(`core-js`)이 별개라는 점을 확인한다.
3. `css-loader` 와 `style-loader` 를 붙인다. 두 로더의 역할이 어떻게 나뉘는지 본다.
4. 이미지와 폰트를 **asset modules** 로 처리한다. (`file-loader` / `url-loader` 는 쓰지 않는다)
5. TypeScript 를 붙인다면 `ts-loader` 방식과 babel 방식의 차이, babel 이 타입 체크를 하지 않는다는 트레이드오프를 짚는다.

빌드 명령:
```bash
npm run build -- steps/02-loaders/webpack.config.js
```

## 깨뜨려보기
- `style-loader` 를 빼고 빌드하면 어떤 에러가 나는지 본다.
- 로더 배열 순서를 뒤집으면 어떻게 되는지 확인한다.

## 통과 조건
- [ ] JS 변환, CSS, 정적 자원이 각각 로더를 통해 처리된다.
- [ ] 로더 배열의 실행 방향을 설명할 수 있다.

## 확인 질문
트랜스파일과 폴리필의 차이를 예를 들어 설명할 수 있는가.
