# react-from-scratch

Vite 없이 **webpack · Babel · TypeScript 로 React 앱의 빌드 환경을 한 단계씩 직접 만드는** 학습 playground.

완성된 설정을 복사해두고 읽는 레포가 아니다. 설정은 **내가 직접 친다.**
한 옵션을 채울 때마다 빌드해서 결과를 눈으로 확인하고, 일부러 깨뜨려서 에러 메시지를 읽는다.

목적지는 하나다 — **빈 폴더에서 React + TS 빌드 환경을 남의 보일러플레이트 없이 세팅할 수 있게 되는 것.**

## 준비

```bash
node -v          # 20.9 이상
npm install      # 처음 한 번만
```

지금 설치돼 있는 건 `webpack`, `webpack-cli` 둘뿐이다.
나머지(babel-loader, react, typescript, dev-server ...)는 **그 스텝에서 처음 필요해지는 순간에 하나씩** 설치한다.
무엇이 왜 필요한지 모른 채 깔리는 것을 막기 위해서다.

## 어떻게 진행하나

1. [`ROADMAP.md`](ROADMAP.md) 로 전체 지도를 본다.
2. `steps/NN-이름/MISSION.md` 를 연다. 그 스텝의 목표 · 할 일 · 통과 조건이 있다.
3. **할 일** 을 하나씩 순서대로. 한 번에 하나만 추가하고, 추가할 때마다 빌드한다.
4. **깨뜨려보기** 를 반드시 한다. 정상 동작보다 실패 메시지에서 배우는 게 많다.
5. **통과 조건** 을 채우면 `/wrap` 으로 마무리한다. 다음 세션이 이어갈 수 있도록 기록이 남는다.
6. 배운 걸 내 말로 정리하고 싶으면 `/recall`.

한 스텝이 끝나면 `/commit` 으로 커밋을 남긴다 (`step 03: babel 적용`). 다음 스텝에서 뭔가 깨졌을 때 돌아올 지점이 된다.

## 폴더 구조

앱은 **루트에서 누적으로 자란다.** 스텝마다 폴더를 새로 만들지 않는다. 실제 프로젝트와 같은 모양을 유지하기 위해서다.

```
.
├── src/                 # 내가 만드는 React 앱 (STEP 01 부터 생긴다)
├── webpack.config.js    # STEP 01 에서 내가 만든다
├── package.json
│
├── ROADMAP.md           # 전체 지도 + 레퍼런스 링크
├── PROGRESS.md          # 지금 어디까지 왔는지 (새 세션이 가장 먼저 읽는 파일)
├── steps/NN-*/MISSION.md   # 스텝별 미션
├── journal/             # 스텝별 진행 기록 — Claude 가 쓴다 (/wrap)
├── understanding/       # 내 언어로 쓴 정리 — 내가 말하면 받아적는다 (/recall)
└── labs/                # 곁다리 실험. 본 앱과 무관한 것만
```

`journal/` 과 `understanding/` 은 역할이 다르다.
전자는 "무슨 일이 있었는가"(사실 기록), 후자는 "내가 무엇을 이해했는가"(내 언어).

## 스킬

| 명령 | 언제 | 무엇을 하나 |
| --- | --- | --- |
| `/start` | 세션을 시작할 때 | 기록과 실제 파일을 대조해 지금 어느 스텝인지, 무엇부터 할지 알려준다 |
| `/wrap` | 한 스텝을 끝냈을 때 | 통과 조건을 점검하고 `journal/` 과 `PROGRESS.md` 를 갱신한다 |
| `/recall` | 배운 걸 내 말로 확인하고 싶을 때 | 내가 설명한 것을 받아적고, 빈 곳을 짚어 `understanding/` 에 남긴다 |
| `/commit` | 작업을 남길 때 | 변경사항을 성격별로 나눠 커밋하고 `origin` 에 푸시한다 |

## 원칙

- 근거는 블로그가 아니라 [공식 문서](https://webpack.js.org/)다.
- webpack 5 기준. `file-loader`/`url-loader`/`raw-loader` 대신 **asset modules**, `CleanWebpackPlugin` 대신 **`output.clean`**.
- 다른 빌드 도구(Vite, Parcel, Rollup, esbuild)나 보일러플레이트(CRA)는 결과물에 쓰지 않는다.
  단 "Vite 에선 이게 자동이었다" 같은 **비교**는 적극적으로 한다.
- 각 스텝은 의도적으로 얕게 판다. MISSION 의 "이 스텝에서 다루지 않는 것" 은 지킨다. 다 아는 것보다 끝까지 가는 게 먼저다.
