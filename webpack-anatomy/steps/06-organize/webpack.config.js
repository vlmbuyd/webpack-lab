// STEP 06 — organize
//
// 여기까지 오면 설정 하나가 꽤 길어져 있다.
// 먼저 05 까지의 설정을 이 한 파일에 모아 동작시킨 다음, 아래 세 파일로 쪼갠다.
//
//   webpack.common.js  — dev/prod 가 공유하는 것
//   webpack.dev.js     — common + 개발에만 필요한 것
//   webpack.prod.js    — common + 배포에만 필요한 것
//
// 쪼개기 전에 스스로 답해본다: 어떤 옵션이 common 이고, 어떤 옵션이 갈라져야 하는가?

module.exports = {
  // mode:
  // entry:
  // output: { ... },
  // module: { rules: [ ... ] },
  // plugins: [ ... ],
  // optimization: { ... },

  // (3) import 경로 정리
  // resolve: {
  //   alias:
  //   extensions:
  // },
};
