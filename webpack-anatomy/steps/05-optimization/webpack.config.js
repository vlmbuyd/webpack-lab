// STEP 05 — optimization
//
// 순서가 중요하다. (1) analyzer 를 먼저 붙여 "지금 무엇이 큰지" 본 다음에 손댄다.
// 하나 바꿀 때마다 다시 빌드하고 analyzer 로 전후를 비교한다.
//   npm run build -- steps/05-optimization/webpack.config.js

module.exports = {
  // mode:
  // entry:
  // output: {
  //   path:
  //   (6) filename:      // 캐싱을 생각하면 이름을 어떻게 지어야 할까
  //   clean:
  // },

  // module: { rules: [ ... ] },

  plugins: [
    // (1) 측정 먼저
  ],

  optimization: {
    // (2) splitChunks:
    // (4) usedExports / sideEffects — mode 에 따라 이미 켜져 있는 것은 무엇인지 확인
    // (5) minimize / minimizer:
    // (6) runtimeChunk:
  },
};
