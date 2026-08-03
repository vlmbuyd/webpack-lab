# STEP 02 — HTML 자동 생성과 plugin

> 한 줄: 번들을 브라우저에서 실제로 열어보고, HTML 을 손으로 관리하는 문제를 plugin 으로 없앤다.

## 왜 이걸 하나

01에서 만든 번들은 아직 브라우저에서 못 연다. 그 JS 를 불러줄 HTML 이 없기 때문이다.
HTML 을 손으로 만들면 되지만 — `output.filename` 을 바꾸는 순간 `<script src>` 도 같이 고쳐야 한다.
나중에 파일명에 해시가 붙기 시작하면(`main.a1b2c3.js`) 손으로 관리하는 건 불가능해진다.

이 문제를 **plugin** 이 해결한다. 그리고 plugin 이 무엇인지 처음 배우는 게 이 스텝의 진짜 목적이다.

## 배경

webpack 의 확장 지점은 두 가지고, 하는 일이 다르다.

| | loader | plugin |
| --- | --- | --- |
| 대상 | **파일 하나** | **빌드 전체** |
| 시점 | 모듈을 읽어들일 때 | 빌드 생명주기의 특정 순간 |
| 예 | "이 .css 를 JS 가 이해할 수 있게 바꿔" | "번들 다 만들었으면 그걸 참조하는 HTML 도 하나 뽑아" |

`html-webpack-plugin` 은 빌드가 끝나는 시점에 끼어들어 **결과 번들 파일명을 알아내고**, 그걸 `<script>` 로 넣은 HTML 을 `dist/` 에 생성한다. 파일명이 바뀌어도 자동으로 따라온다.

## 할 일

1. 먼저 **문제를 겪는다.** `dist/index.html` 을 손으로 만들고 `<script src="./bundle.js">` 를 넣어 브라우저로 연다. 동작을 확인한 뒤 `output.filename` 을 바꿔 빌드하고 다시 열어본다. 무엇이 깨지는가?
2. plugin 을 설치한다.
   ```bash
   npm i -D html-webpack-plugin
   ```
   `-D` = devDependencies. 빌드할 때만 필요하고 배포되는 앱 코드에는 안 들어가기 때문이다.
3. config 에 `plugins: []` 배열을 추가하고 인스턴스를 넣는다. plugin 은 **클래스**라서 `new` 로 만든다는 점이 loader 와 다르다.
4. 옵션 없이 먼저 빌드한다. `dist/index.html` 이 생겼는가? 열어서 `<script>` 태그를 확인한다.
5. `template` 옵션으로 내 HTML 을 뼈대로 쓰게 한다. `public/index.html` 을 만들고 `<div id="root"></div>` 를 넣어둔다 (04에서 React 가 여기에 붙는다). `title` 옵션도 같이 시험해본다.
6. **01에서 남은 문제 해결** — 이전 빌드 산출물이 `dist/` 에 계속 쌓이는 문제. `output.clean: true` 를 켜고 빌드 전후로 `dist/` 를 비교한다.
   > webpack 4 시절엔 `clean-webpack-plugin` 을 썼다. webpack 5 부터는 내장 옵션이다. 검색하면 옛날 글이 많이 나오니 주의.

## 깨뜨려보기

- `template` 에 없는 경로를 주고 빌드한다. 에러가 **어느 단계**에서 나는가?
- `template` HTML 안에 `<script src="./bundle.js">` 를 직접 써두고 빌드한다. 결과 HTML 에 script 가 몇 개인가? plugin 이 뭘 하는지 확실해진다.
- `output.clean` 을 끄고 `filename` 을 두세 번 바꿔 빌드한 뒤 `dist/` 를 본다.

## 통과 조건

- [ ] `dist/index.html` 이 자동 생성되고, 브라우저로 열면 앱이 동작한다
- [ ] `output.filename` 을 바꿔도 HTML 을 손대지 않고 그대로 동작한다
- [ ] loader 와 plugin 이 각각 무엇을 담당하는지 한 문장으로 구분해 말할 수 있다
- [ ] `output.clean` 의 효과를 눈으로 확인했다

## 확인 질문

plugin 을 `new` 로 인스턴스화해서 배열에 넣는 이유는 뭘까? (힌트: plugin 은 옵션을 받아 빌드 생명주기에 자기 자신을 등록한다)

## 이 스텝에서 다루지 않는 것

- HTML 안의 이미지·CSS 참조 처리 — 07에서
- 여러 개의 HTML(멀티 페이지) — 필요해지면 그때
- plugin 을 직접 만들기(Compiler/Compilation hooks) — 이 레포 범위 밖. 원리만 알고 넘어간다

## 레퍼런스

- https://webpack.js.org/concepts/plugins/
- https://github.com/jantimon/html-webpack-plugin#options
- https://webpack.js.org/configuration/output/#outputclean
