# STEP 01 — entry / output / mode

## 목표
webpack 설정의 가장 바깥 골격 세 개(`entry`, `output`, `mode`)를 손으로 채운다.

## 배경
config 없이 돌아가던 것도 결국 기본값(`entry: src/index.js`, `output: dist/main.js`)이 있었기 때문이다.
그 기본값을 명시적으로 통제하는 단계다.

## 할 일
1. `webpack.config.js` 에 `entry`, `output`, `mode` 를 채운다.
2. `output` 의 `path` 와 `filename` 을 바꿔보고 결과 위치가 달라지는지 확인한다.

빌드 명령:
```bash
npm run build -- steps/01-entry-output/webpack.config.js
```

## 깨뜨려보기
- `entry` 를 존재하지 않는 파일로 지정하면 어떤 에러가 나는지 본다.
- `output.path` 를 상대 경로로 주면 왜 에러가 나는지 확인한다.

## 통과 조건
- [ ] `entry`, `output`, `mode` 를 스스로 채운 config 로 빌드가 성공한다.
- [ ] 각 줄을 `notes.md` 에 왜 넣었는지 기록했다.

## 확인 질문
`mode` 가 `development` 와 `production` 에서 각각 자동으로 켜주는 것이 무엇인가.
