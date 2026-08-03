# STEP 03 — plugins

## 목표
로더로는 못 하는, 빌드 과정 전체에 개입하는 작업을 플러그인으로 처리한다.

## 배경
로더가 "파일 하나를 변환"이라면 플러그인은 "빌드 생명주기에 훅으로 끼어드는" 것이다.
HTML 생성, CSS 파일 추출 같은 건 개별 파일 변환이 아니라 빌드 차원의 작업이다.

## 할 일
1. `html-webpack-plugin` 으로 번들을 자동으로 주입한 HTML 을 생성한다.
2. `mini-css-extract-plugin` 으로 CSS 를 별도 파일로 뽑는다. `style-loader` 와 무엇이 다른지 본다.
3. `output.clean` 으로 dist 를 매 빌드마다 정리한다. (`CleanWebpackPlugin` 은 쓰지 않는다)

빌드 명령:
```bash
npm run build -- steps/03-plugins/webpack.config.js
```

## 깨뜨려보기
`html-webpack-plugin` 없이 빌드하면 만들어진 번들을 어떻게 브라우저에 연결해야 하는지 직접 겪어본다.

## 통과 조건
- [ ] HTML 이 자동 생성되고 번들이 주입된다.
- [ ] 로더와 플러그인의 차이를 한 문장으로 설명할 수 있다.

## 확인 질문
`style-loader` 와 `mini-css-extract-plugin` 을 각각 언제 쓰는가.
