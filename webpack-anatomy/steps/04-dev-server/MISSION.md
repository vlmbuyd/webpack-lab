# STEP 04 — dev server / source map / HMR

## 목표
개발 중 반복 속도를 결정하는 요소(dev server, 소스 맵, HMR)를 구성한다.

## 배경
매번 빌드하고 새로고침하는 건 느리다.
dev server 는 메모리에서 서빙하고, 소스 맵은 변환된 코드를 원본으로 되짚게 하며, HMR 은 상태를 유지한 채 갱신한다.

## 할 일
1. `webpack-dev-server` 를 붙인다. `historyApiFallback`(SPA 라우팅)과 `proxy`(CORS 우회)를 확인한다.
2. `devtool` 로 소스 맵을 켠다. 종류가 왜 그렇게 많은지, 개발용과 배포용을 왜 다르게 쓰는지 본다.
3. HMR 을 켠다. 단순 새로고침과의 차이를 확인한다. React 라면 `react-refresh` 가 왜 추가로 필요한지 짚는다.

실행 명령:
```bash
npm run dev -- steps/04-dev-server/webpack.config.js
```

## 깨뜨려보기
- 폼에 값을 입력해둔 상태에서 코드를 고쳐본다. HMR 이 켜졌을 때와 꺼졌을 때 입력값이 유지되는지 비교한다.
- `devtool` 을 껐다 켜고 브라우저 디버거에서 원본 코드가 보이는지 확인한다.

## 통과 조건
- [ ] dev server 에서 수정이 즉시 반영된다.
- [ ] 소스 맵이 켜진 상태에서 원본 위치로 디버깅할 수 있다.

## 확인 질문
HMR 과 라이브 리로드는 무엇이 다른가.
