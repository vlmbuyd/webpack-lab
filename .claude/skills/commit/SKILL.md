---
name: commit
description: 변경사항을 성격별로 분류해 여러 개의 의미 있는 커밋으로 나누고, 확인을 받은 뒤 커밋하고 origin 에 푸시한다. 학습자가 "커밋해줘", "커밋하고 푸시", "/commit" 이라고 할 때 사용한다.
---

# commit — 분류해서 커밋하고 푸시

작업하다 보면 스텝 진행 · 기록 · 문서 수정이 뒤섞인다. 그걸 한 덩어리로 커밋하면 나중에 "03에서 뭘 했더라" 를 찾을 수 없다.
이 스킬은 변경사항을 **성격별로 나눠 커밋하고 푸시**한다.

이 레포는 `main` 단독으로 운영한다. **새 브랜치를 만들지 않는다.** 지금 있는 브랜치에 그대로 커밋한다.

## 절차

### 1. 변경사항 파악

```bash
git status --short
git diff --stat
git diff --cached --stat
git log --oneline -5
```

- 이미 staged 된 게 있으면 그것도 분류 대상에 포함한다.
- 최근 커밋 메시지를 봐서 **기존 스타일을 따른다.** 아래 규칙보다 이 레포의 실제 관행이 우선이다.
- 변경량이 크면 `git diff -- <경로>` 로 실제 내용을 본다. 파일명만 보고 메시지를 지어내지 않는다.

### 2. 분류

이 레포의 변경은 대개 이 다섯 갈래다. **해당하는 것만** 커밋으로 만든다.

| 갈래 | 경로 | 메시지 | 예 |
| --- | --- | --- | --- |
| 스텝 진행 | `src/`, `webpack.config.js`, `config/`, `babel.config.*`, `tsconfig.json`, `package.json`, `package-lock.json`, `public/` | `step NN: 요약` | `step 03: babel-loader 로 트랜스파일 적용` |
| 기록 | `journal/`, `PROGRESS.md`, `understanding/` | `record: 요약` | `record: step 03 마무리` |
| 문서·미션 | `steps/*/MISSION.md`, `README.md`, `ROADMAP.md`, `CLAUDE.md` | `docs: 요약` | `docs: 07 미션에 CSS Modules 추가` |
| 스킬·설정 | `.claude/` | `chore: 요약` | `chore: /commit 스킬 추가` |
| 실험 | `labs/` | `labs: 요약` | `labs: 번들 내부 구조 확인용 예제` |

**분류 원칙:**

- **스텝 진행이 있으면 그게 항상 첫 커밋이다.** 기록(`record:`)은 그 작업을 요약한 것이므로 뒤에 온다.
- `package.json` / `package-lock.json` 은 **함께 움직인다.** 절대 떼어놓지 않는다. 의존성이 바뀌었으면 그 의존성을 쓰는 스텝 커밋에 같이 넣는다.
- 한 갈래가 서로 무관한 두 주제를 담고 있으면 나눈다 (예: `docs:` 안에 03 미션 수정과 README 개편이 섞였으면 둘로).
- 반대로, **억지로 쪼개지 않는다.** 커밋 3~4개면 충분하다. 5개를 넘어가면 묶을 수 있는 걸 묶는다.
- 스텝 번호는 `PROGRESS.md` 의 현재 위치와 변경된 파일로 판단한다. 애매하면 학습자에게 묻는다. **추측한 번호를 메시지에 박지 않는다.**

### 3. 커밋하면 안 되는 것 걸러내기

스테이징 전에 반드시 확인한다.

- `dist/`, `node_modules/` — `.gitignore` 에 있지만 `git status` 에 보이면 무시된 게 아니다. 이 경우 커밋하지 말고 학습자에게 알린다.
- `.env`, 키·토큰이 들어간 파일 — 발견하면 **커밋을 멈추고** 알린다.
- 디버깅용 임시 파일, 깨뜨려보기 하다 만 상태의 파일 — 의도한 변경인지 한 줄로 확인한다.
- 스크래치패드나 임시 디렉터리 경로

의심스러운 게 있으면 진행하지 말고 묻는다.

### 4. 계획 제시 — 실행 전 한 번만 확인받는다

아래 형식으로 보여주고 확인을 받는다. **커밋마다 묻지 않는다. 전체에 대해 한 번이다.**

```
1. step 03: babel-loader 로 트랜스파일 적용
   webpack.config.js, babel.config.json, package.json, package-lock.json, src/index.js

2. record: step 03 마무리
   journal/03-babel.md, PROGRESS.md

3. docs: 03 미션에 browserslist 확인 절차 추가
   steps/03-babel/MISSION.md

→ 3개 커밋 후 origin/main 에 푸시. 진행할까?
```

학습자가 "그냥 해" / "진행" 하면 실행한다. `/commit -y` 처럼 인자가 왔으면 이 확인을 건너뛰고 바로 실행한다.

### 5. 실행

```bash
git add <경로들>          # 갈래별로 명시적으로. git add -A 를 쓰지 않는다
git commit -m "..."
```

- `git add -A` 나 `git add .` 는 **쓰지 않는다.** 분류가 무의미해지고 걸러내기로 뺀 파일이 딸려 들어간다.
- 커밋 메시지는 한글 한 줄. 본문은 필요할 때만 (설정 하나를 왜 그 값으로 했는지 같은 것).
- 각 커밋 후 `git status --short` 로 남은 게 의도한 대로인지 확인한다.
- pre-commit hook 이 커밋을 고쳤을 수 있으니, 훅이 있는 레포라면 커밋 후 상태를 확인한다.

커밋 메시지에 공동 작성자 정보를 넣는다:

```
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
```

### 6. 푸시

```bash
git push
```

- upstream 이 없으면 `git push -u origin <현재 브랜치>`.
- 실패하면 **재시도하지 말고** 원인을 그대로 전한다.
  - `rejected (non-fast-forward)` → 원격에 새 커밋이 있다. `git pull --rebase` 를 제안만 하고, 학습자가 승낙해야 실행한다. 임의로 rebase 하거나 force push 하지 않는다.
  - 인증 실패 → 학습자가 직접 해결해야 한다. `! gh auth login` 처럼 직접 칠 명령을 안내한다.
- **force push 는 어떤 경우에도 하지 않는다.**

### 7. 보고

2줄 이내. 만든 커밋 개수와 메시지 요약, 푸시 결과.

```
3개 커밋 후 origin/main 에 푸시 완료 (a1b2c3d..e4f5g6h).
```

## 하지 않는 것

- 새 브랜치를 만들지 않는다. 이 레포는 `main` 하나로 간다.
- PR 을 만들지 않는다. 요청하면 그때.
- 커밋할 것을 만들어내지 않는다. 파일을 고치거나 포맷하거나 정리하지 않는다. **있는 그대로 커밋한다.**
- 변경사항이 없으면 아무것도 하지 않고 그렇게 말한다.
- `git reset`, `git checkout -- <file>`, `git stash drop` 등 작업을 되돌리는 명령을 쓰지 않는다.
- 통과 조건이나 스텝 완료 여부를 판정하지 않는다. 그건 `/wrap` 이다. 미완 상태로 커밋해도 된다 — 되돌릴 지점을 남기는 게 목적이므로.
