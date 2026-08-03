// STEP 02 — loaders
//
// 01 에서 채운 entry / output / mode 는 여기서도 다시 필요하다. (복붙이 아니라 직접 쓴다)
// 그 다음 module.rules 를 항목 하나씩 추가한다. 하나 추가할 때마다 빌드.
//   npm run build -- steps/02-loaders/webpack.config.js
//
// 필요한 패키지는 그 항목을 시작할 때 그때그때 설치한다. 미리 다 깔지 않는다.

module.exports = {
  // mode:
  // entry:
  // output: { ... },

  module: {
    rules: [
      // (1) JS 신문법 변환
      // { test: , exclude: , use: },
      // (3) CSS
      // { test: , use: [ ... ] },
      // (4) 이미지 / 폰트 — asset modules
      // { test: , type: },
    ],
  },
};
