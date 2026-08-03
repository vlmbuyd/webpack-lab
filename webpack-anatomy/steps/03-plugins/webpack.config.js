// STEP 03 — plugins
//
// 02 까지의 entry / output / mode / module.rules 를 여기서도 갖춘 뒤,
// plugins 를 하나씩 추가한다. 하나 추가할 때마다 빌드하고 dist 를 눈으로 확인.
//   npm run build -- steps/03-plugins/webpack.config.js

module.exports = {
  // mode:
  // entry:
  // output: {
  //   path:
  //   filename:
  //   (3) clean:
  // },

  module: {
    rules: [
      // CSS 규칙 — (2) 에서 style-loader 자리를 무엇으로 바꿔야 하는지 생각해본다.
    ],
  },

  plugins: [
    // (1) HTML 생성
    // (2) CSS 추출
  ],
};
