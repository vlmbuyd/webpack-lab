# STEP 07 — CSS · 이미지 · 폰트

> 한 줄: `import './a.css'` 가 실제로 무슨 일을 하는지 밝히고, JS 가 아닌 자원을 처리한다.

## 왜 이걸 하나

`import './App.css'` 는 이상한 문장이다. CSS 는 자바스크립트가 아닌데 왜 import 로 가져올까?
Vite 에선 그냥 됐으니 넘어갔겠지만, webpack 에선 **내가 그 통로를 직접 만들어야 한다.** 만들면서 그 문장이 실제로 뭘 하는지 알게 된다.

## 배경

CSS 는 loader **두 개**가 이어서 처리한다. 순서가 중요하다.

| loader | 하는 일 |
| --- | --- |
| `css-loader` | CSS 파일을 읽어 **JS 모듈로 바꾼다.** `@import` 와 `url()` 도 의존성으로 인식해 따라간다 |
| `style-loader` | 그 JS 를 실행하면 런타임에 `<style>` 태그를 만들어 `<head>` 에 꽂는다 |

`use: ['style-loader', 'css-loader']` 는 **오른쪽에서 왼쪽으로** 실행된다. 배열 순서와 실행 순서가 반대다. 이걸 모르면 반드시 한 번 걸린다.
직관적으로는 "css-loader 로 읽어서 → style-loader 로 주입" 인데, 배열은 "결과를 감싸는 순서"로 쓰기 때문이다.

**하지만 프로덕션에서는 style-loader 가 곤란하다.** JS 가 실행돼야 스타일이 붙으므로, 로딩 중 스타일 없는 화면(FOUC)이 잠깐 보이고 CSS 를 따로 캐싱할 수도 없다.
그래서 배포용은 `mini-css-extract-plugin` 으로 **별도 `.css` 파일로 뽑아** `<link>` 로 넣는다. 개발은 style-loader(빠름), 프로덕션은 extract — 이 분기가 08의 재료가 된다.

**이미지·폰트**는 loader 없이 webpack 5 내장 **asset modules** 로 처리한다.

| type | 결과 |
| --- | --- |
| `asset/resource` | 파일로 내보내고 URL 을 돌려준다 |
| `asset/inline` | data URI 로 번들에 박아넣는다 (요청 0회, 대신 번들이 커짐) |
| `asset/source` | 파일 내용을 문자열로 |
| `asset` | 크기 기준(기본 8KB)으로 위 둘을 자동 선택 |

> webpack 4 자료에 나오는 `file-loader` / `url-loader` / `raw-loader` 가 각각 위 셋을 하던 것이다. 지금은 쓰지 않는다.

## 할 일

1. `src/App.css` 를 만들고 컴포넌트에서 import 한다. 그대로 빌드한다. **에러 메시지를 반드시 읽는다** — "이 파일을 처리할 loader 가 없다"고 정확히 알려준다. loader 가 왜 필요한지 이보다 좋은 설명이 없다.
2. 설치하고 rule 을 추가한다.
   ```bash
   npm i -D css-loader style-loader
   ```
   `use` 배열 순서를 **일부러 뒤집어서** 한 번 빌드해본다. 어떤 에러가 나는가?
3. 브라우저 devtools 의 Elements 탭에서 `<head>` 를 본다. `<style>` 태그가 언제 생기는가?
4. **CSS Modules 를 켜본다.** `css-loader` 옵션에 `modules: true` 를 주고 `App.module.css` 로 이름을 바꾼 뒤 `import styles from './App.module.css'` 로 쓴다. 클래스 이름이 어떻게 변형되는지 devtools 에서 확인한다. 전역 CSS 의 이름 충돌 문제를 빌드 타임에 푸는 방식이다.
   > `.module.css` 만 modules 로 처리하려면 rule 을 두 개로 나눠야 한다. 규칙을 `test` 로 구분하는 연습이다.
   > TS 를 쓰면 `import styles from './App.module.css'` 에서 타입 에러가 난다. `.d.ts` 를 하나 만들어 선언해줘야 한다 — 05에서 본 `.d.ts` 가 여기서 쓰인다.
5. **프로덕션 분기.**
   ```bash
   npm i -D mini-css-extract-plugin
   ```
   `mode` 에 따라 `style-loader` 대신 `MiniCssExtractPlugin.loader` 를 쓰도록 하고, plugin 도 추가한다.
   프로덕션 빌드 후 `dist/` 에 `.css` 파일이 생기고 HTML 에 `<link>` 가 들어갔는지 확인한다. (html-webpack-plugin 이 알아서 넣어준다 — 02에서 만든 것이 여기서 값을 한다)
6. **이미지.** `src/` 에 이미지를 하나 넣고 컴포넌트에서 import 해 `<img src={...} />` 로 쓴다. `asset/resource` rule 을 추가한다. import 한 값이 **문자열 URL** 이라는 걸 콘솔로 확인한다.
7. `asset/inline` 과 `asset` 으로 바꿔가며 `dist/` 결과를 비교한다. 작은 아이콘은 왜 inline 이 유리한가?
8. `output.assetModuleFilename` 으로 출력 경로를 정리한다 (`images/[name][ext]` 등).

## 깨뜨려보기

- CSS rule 을 지우고 빌드해 에러 메시지 전문을 읽는다. webpack 이 어떤 loader 를 쓰라고 제안하는가?
- 이미지 rule 없이 이미지를 import 한다. 에러가 CSS 때와 같은 종류인가?
- `asset` 의 크기 기준(`parser.dataUrlCondition.maxSize`)을 아주 크게/작게 바꿔 결과를 비교한다.

## 통과 조건

- [ ] CSS 가 적용되고, 개발(`<style>`)과 프로덕션(`<link>` + 별도 파일)의 차이를 눈으로 봤다
- [ ] loader 배열이 오른쪽→왼쪽으로 실행된다는 걸 실패 사례로 확인했다
- [ ] 이미지를 import 해서 화면에 띄웠고, import 한 값이 무엇인지 안다
- [ ] `asset/resource` 와 `asset/inline` 의 트레이드오프를 말할 수 있다

## 확인 질문

CSS Modules 는 어떤 문제를 해결하나? 그리고 그 해결이 **빌드 타임에** 일어난다는 게 무슨 뜻인가?

## 이 스텝에서 다루지 않는 것

- Sass / PostCSS / Tailwind — 원리는 같다(loader 를 하나 더 앞에 붙인다). 필요하면 부록으로
- CSS 최적화(중복 제거, 압축) — 09에서
- 폰트는 이미지와 처리 방식이 같으므로 rule 하나만 추가하고 넘어간다

## 레퍼런스

- https://webpack.js.org/loaders/css-loader/
- https://webpack.js.org/loaders/style-loader/
- https://webpack.js.org/plugins/mini-css-extract-plugin/
- https://webpack.js.org/guides/asset-modules/
- https://github.com/css-modules/css-modules
