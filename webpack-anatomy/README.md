# webpack-anatomy

webpack 5 를 **한 줄씩 직접 쌓으면서** 배우는 playground.

완성된 설정을 복사해두고 읽는 레포가 아니다. 각 스텝의 `webpack.config.js` 는 주석 뼈대만 있고,
값은 **학습자가 직접 채운다**. 한 옵션을 채울 때마다 빌드해서 결과를 눈으로 확인하는 것이 목적이다.

## 준비

- Node 20.9 이상 (`node -v` 로 확인)
- 처음 한 번만: `npm install`

의존성은 `webpack`, `webpack-cli` 두 개로 시작한다.
나머지(babel-loader, css-loader, html-webpack-plugin ...)는 **그 스텝에서 처음 필요해지는 순간에 하나씩** 설치한다.
미리 다 깔아두지 않는다. 무엇이 왜 필요한지 모른 채 설치되는 것을 막기 위해서다.

## 실행 방법

루트에 package.json 하나만 있고, 빌드할 스텝의 config 경로를 인자로 넘긴다.

```bash
# 빌드
npm run build -- steps/01-entry-output/webpack.config.js

# dev server (04 스텝부터)
npm run dev -- steps/04-dev-server/webpack.config.js
```

스텝 00 은 config 자체가 없으므로 예외다. 해당 폴더로 들어가서 실행한다.

```bash
cd steps/00-no-config
npx webpack --mode development
```

> `--config` 로 config 를 넘기면 webpack 의 `context` 기본값은 **config 파일 위치가 아니라 실행한 디렉터리(루트)** 다.
> 그래서 각 스텝의 config 안에서는 경로를 `__dirname` 기준으로 잡아야 한다. 01 스텝에서 직접 부딪히게 된다.

## 스텝 목록

| 스텝 | 폴더 | 주제 | 한 줄 요약 |
| --- | --- | --- | --- |
| 00 | `steps/00-no-config` | 번들이란 무엇인가 | config 없이 빌드하고 번들 내부를 직접 읽는다 |
| 01 | `steps/01-entry-output` | entry / output / mode | 설정의 가장 바깥 골격을 손으로 채운다 |
| 02 | `steps/02-loaders` | loader | JS 밖의 자원(신문법, CSS, 이미지)을 변환한다 |
| 03 | `steps/03-plugins` | plugin | 빌드 생명주기에 개입한다 (HTML 생성, CSS 추출, clean) |
| 04 | `steps/04-dev-server` | dev server / source map / HMR | 개발 반복 속도를 만든다 |
| 05 | `steps/05-optimization` | 최적화 | 측정 먼저, 그 다음 스플리팅·트리 셰이킹·압축·캐싱 |
| 06 | `steps/06-organize` | 설정 분리 | webpack-merge 로 common/dev/prod 를 나눈다 |

## 각 스텝 폴더 구성

```
steps/NN-이름/
├── MISSION.md        # 목표 / 배경 / 할 일 / 깨뜨려보기 / 통과 조건 / 확인 질문
├── src/              # 아주 작은 예제 소스
├── webpack.config.js # 주석 뼈대만. 값은 직접 채운다
└── notes.md          # 왜 이 줄을 넣었는지 한 줄씩 기록
```

## 진행 방법

1. `MISSION.md` 를 읽는다.
2. **할 일** 을 항목 하나씩 순서대로 한다. 한 번에 하나만 추가하고, 추가할 때마다 빌드한다.
3. 채운 줄마다 `notes.md` 에 "왜 넣었는지" 한 줄을 남긴다.
4. **깨뜨려보기** 를 반드시 한다. 정상 동작보다 실패 메시지에서 배우는 게 많다.
5. **통과 조건** 과 **확인 질문** 을 스스로 답해본 뒤 다음 스텝으로 간다. 순서를 건너뛰지 않는다.

## 기준

- 근거는 블로그가 아니라 공식 문서 <https://webpack.js.org/> 다.
- webpack 5 기준. `file-loader` / `url-loader` / `raw-loader` 대신 **asset modules**, `CleanWebpackPlugin` 대신 **`output.clean`** 을 쓴다.
- CSS 코어 통합(`experiments.css`)은 아직 실험 단계라 이 레포에서는 `mini-css-extract-plugin` 을 쓴다.
- 다른 빌드 도구(Vite, Parcel, Rollup, esbuild)나 보일러플레이트(CRA)는 쓰지 않는다.

## scratchpad/

빌드 결과를 붙여넣고 비교하거나, 실험용 파일을 던져두는 공간. 학습 기록은 각 스텝의 `notes.md` 에 남긴다.
