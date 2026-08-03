# STEP 06 — organize

## 목표
지금까지의 설정을 유지보수 가능한 형태로 나눈다. **이 단계는 반드시 마지막에 한다.**

## 배경
처음부터 분리하면 뭐가 어디 있는지 모른 채 복붙하게 된다. 전체를 이해한 다음에 나눠야 의미가 있다.

## 할 일
1. `webpack-merge` 로 `common`, `dev`, `prod` 를 분리한다.
2. 환경변수를 주입한다 (`DefinePlugin` 또는 `env`).
3. `resolve.alias` 와 `resolve.extensions` 로 import 경로를 정리한다.

실행 명령 (두 개가 각각 동작해야 한다):
```bash
npm run dev   -- steps/06-organize/webpack.dev.js
npm run build -- steps/06-organize/webpack.prod.js
```

## 깨뜨려보기
dev 설정과 prod 설정에서 `devtool`, `mode`, 최적화가 각각 어떻게 달라지는지 대조한다.

## 통과 조건
- [ ] 하나의 명령으로 dev, 다른 명령으로 prod 빌드가 각각 동작한다.
- [ ] 왜 이 세 파일로 나눴는지 설명할 수 있다.

## 확인 질문
common 에 두어야 할 설정과 dev/prod 로 갈라야 할 설정을 어떻게 구분하는가.

---

이 폴더의 `webpack.config.js` 는 시작점이자 안내판이다.
분리를 시작할 때 `webpack.common.js` / `webpack.dev.js` / `webpack.prod.js` 를 직접 만든다.
