# STEP 05 — optimization

## 목표
번들 크기와 로딩을 개선하는 기법을 **반드시 측정과 함께** 다룬다.

## 배경
측정 없는 최적화는 학습도 근거도 안 된다. 먼저 무엇이 큰지 눈으로 본 다음 손댄다.

## 할 일
1. `webpack-bundle-analyzer` 를 **먼저** 붙여 현재 번들 구성을 본다.
2. 코드 스플리팅: entry 분리, 동적 `import()`, `optimization.splitChunks` 세 층위를 구분한다.
3. 지연 로딩: `React.lazy` 와 `Suspense` 가 동적 `import()` 위에 얹힌 것임을 연결한다.
4. 트리 셰이킹: ESM 정적 분석이 전제라 babel 의 `modules: false` 가 필요한 점, `sideEffects` 필드의 의미를 확인한다.
5. 압축: `TerserPlugin`, `css-minimizer-webpack-plugin`.
6. 캐싱: `[contenthash]`, `runtimeChunk`.

빌드 명령:
```bash
npm run build -- steps/05-optimization/webpack.config.js
```

## 깨뜨려보기
- `sideEffects` 설정을 바꾼 뒤 CSS 가 사라지는지 확인한다.
- 동적 `import()` 를 정적 `import` 로 바꾼 뒤 analyzer 에서 청크가 어떻게 합쳐지는지 본다.

## 통과 조건
- [ ] analyzer 로 최적화 전후 번들을 비교해 보였다.
- [ ] 최소 하나의 청크가 지연 로딩된다.

## 확인 질문
트리 셰이킹이 CommonJS 에서 잘 안 되는 이유는 무엇인가.
