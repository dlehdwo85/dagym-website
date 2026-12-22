@AGENTS.md

# 운영 절차 (주식회사 다짐 웹사이트)

2026-12-23 새로 정리 — 예전 내용은 이 파일의 git 기록에 있다.

별도 지시가 없는 한 모든 작업은 이 절차를 따른다.
기본 원칙 (2026-09-27 사용자 지시): **수정 → 검증 → 반영(코드는 PR, 아래 참고) → 운영 확인 → 필요 시 즉시 재수정.**
Preview는 필수 승인 절차가 아니며, 사용자 승인을 기다리며 멈추지 않는다. 이전 지시서의 "승인 후 main 병합" 문구보다 이 원칙이 우선한다.

- 저장소: `dlehdwo85/dagym-website` · Production 기준 브랜치: `main`
- Vercel 프로젝트: `dagym-website-3532` (구형 `dagym-website` 프로젝트는 건드리지 않음)
- 공식 운영 도메인: `www.dagym-in.co.kr` (대표) · `dagym-in.co.kr`
- 커밋·PR 제목에는 기존 접두어 뒤에 `[W-001]` 같은 업무 번호를 붙일 수 있다. 번호는 대표 PC 로컬 세션만 만든다 — 번호를 지어내지 않는다.

## main 에 올리는 방법
- **코드 변경**: `main` 에 바로 push 하지 않는다. `claude/<주제>` 브랜치 → `main` 대상 PR → `codex-gate` 초록 → 병합(`.claude/rules/codex-pr-gate.md`). 이 규칙이 아래 절차의 'main push'보다 우선한다.
- **문서(.md)만 바뀐 커밋**: `main` 에 바로 push 해도 된다.
- GPT 검수: 로컬(대표 PC) 세션은 PC 공통 GPT(Codex) 검수 규칙을, 클라우드 세션은 `.claude/rules/codex-pr-gate.md` 를 따른다.

## 세션 시작 동기화 — 어느 PC 에서든 매 세션, 묻지 않고
GitHub `origin/main` 이 두 PC(사무실 PC, 노트북)의 단일 기준이다. 전역 SessionStart 훅이 없는 PC 에서도 이 저장소 규칙을 따른다.

1. `git status` 와 현재 브랜치를 확인한다. 개발·운영 기준은 항상 `main` 이다. 새로 받은 사본이 예전 `claude/*` 기본 브랜치에 있으면 `main` 으로 바꾼다.
2. `git fetch origin` 후 로컬 `main` 과 `origin/main` 을 비교한다(앞섬/뒤처짐).
3. 작업 트리가 깨끗하고 뒤처지기만 했으면 묻지 않고 `git pull --ff-only` 한다. 그리고 한 줄로 보고: "이전 PC의 최신 작업까지 반영되었습니다."
4. 아래 중 하나라도 해당하면 자동 pull·merge·rebase 를 **하지 않는다**:
   - 커밋하지 않은 변경이 있음
   - 로컬에만 있는 커밋이 있음
   - 로컬과 원격이 갈라짐
   - 충돌이 날 것 같음

   멈추고 차이를 보고한다: "다른 PC에서 최신 변경이 감지되었고, 현재 PC에도 로컬 변경이 있어 자동 동기화를 중단했습니다." 그리고 안전한 합치기 방법을 제안한다. 강제 push 금지, 올리지 않은 작업 위에 `reset --hard` 금지.
5. `docs/WORK_STATUS.md` 를 읽고 요청 작업을 시작한다. 대표에게 이전 작업을 다시 설명하라고 하지 않는다.

## 세션 끝 — 의미 있는 작업 단위마다, 묻지 않고
1. typecheck·build·테스트를 돌린다. lint 는 저장소에 정의돼 있을 때만.
2. `docs/WORK_STATUS.md` 를 갱신한다. 비밀값·토큰 값은 절대 쓰지 않는다.
   - Production 커밋
   - 완료한 것
   - 진행 중
   - 다음
   - 주의할 점
   - PC 별 메모
3. 커밋한다.
4. 올리기 직전에 `git fetch origin` 을 다시 한다. `origin/main` 이 움직였으면 다시 확인·시험한 뒤에만 올린다.
5. 올린다 — 코드는 `claude/<주제>` PR(위 'main 에 올리는 방법'), 문서만이면 `git push origin main`.
6. `main` 에 들어간 그 커밋의 Vercel Production 배포를 확인한다.

push 전에 먼저 보고한다(말없이 올리지 않음):
- DB 마이그레이션
- 운영 환경변수 변경
- 데이터 삭제
- 유료 API 대량 실행
- 큰 구조 리팩터링
- 실패한 시험
- merge 충돌

로컬에만 두는 시간은 짧게 한다. 안전하고 의미 있는 단위로 올린다.

Git 으로 공유하는 것:
- 코드, 문서, 설정, `CLAUDE.md`
- 비밀값 없는 `.mcp.json`
- 시험, 안내서

Git 으로 공유하지 않는 것:
- `.env*`, 비밀값, API 키, OAuth 토큰
- 쿠키, 브라우저 세션, 로컬 인증 파일

## 절차
1. 최신 `main`에서 작업한다 (작업 브랜치를 쓰면 검증 직후 곧바로 PR 로 올려 합친다 — 장기간 대기하지 않는다).
2. 수정한다. Preview는 대규모 구조 변경 · 빌드 실패 조사 · 복구가 어려운 변경 등 내부 검증이 꼭 필요할 때만 쓴다.
3. 검증: typecheck (`npx tsc --noEmit`) · lint (`npx eslint .`) · production build (`npx next build`) ·
   주요 route · 이미지 404 · 콘솔 / hydration 오류 · 모바일(390) / 태블릿(768) / PC(1280 · 1440) 주요 화면.
4. 검증이 하나라도 실패하면 `main`에 합치지 않는다.
5. 통과하면 최신 `main`과 동기화하고, 충돌이 없으면 PR 로 `main`에 합친다(`codex-gate` 초록 뒤).
   충돌 시 최신 작업 의도를 보존해 해결하고 전체 검증을 다시 한다.
6. 합친 뒤 로컬 `main` 을 `origin/main` 과 맞춘다(문서만 바뀐 커밋은 `main` 을 바로 push).
7. Vercel이 `main` 반영으로 Production Deployment를 만들었는지, `Ready`인지 확인하고 Production URL을 확인한다.
   공식 도메인 연결 후에는 `www.dagym-in.co.kr` 최신 반영까지 확인한다.
8. Production이 자동 생성되지 않으면 원인을 확인하고, 도구 / 권한이 있으면 직접 배포,
   없으면 필요한 수동 조치만 정확히 보고한다.
9. 운영 사이트에서 문제가 발견되면 코드 수정 → build → PR → `main` 반영 → 재배포 (후속 commit으로 즉시 수정).

## main에 자동 반영하지 않는 경우
- 사용자가 "이번 건은 Preview까지만"이라고 요청한 경우
- 빌드 또는 주요 화면 검증이 실패한 경우 (고친 뒤 다시 검증하고 반영)

오래된 브랜치나 Vercel 프로젝트는 임의로 삭제하지 않는다.

## 완료 기준과 보고
완료 = 수정 → 검증 → `main` 반영 → Vercel Production Ready → 운영 도메인 최신 반영 · 확인. "승인 대기"를 기본 상태로 두지 않는다.

완료 보고 항목: 작업 브랜치 · 최종 commit SHA · 검증 결과 · PR 번호와 `codex-gate` 판정 · main 병합 여부 · main 반영(push) 여부 ·
Vercel Production 생성 여부 · Production 상태 · Production URL · 공식 도메인 최신 반영 여부 · 별도 수동 조치 필요 여부

## Codex ↔ Claude 작업 왕복 (2026-10-12부터)
- `docs/agent-handoff/HANDOFF_PROTOCOL.md` 를 따른다(원본은 대표 PC 의 비공개 운영 저장소에 있다).
- 작업지시서: `docs/agent-handoff/orders/<ID>.md`. `wip/*` 브랜치에서 개발한 뒤 검수를 직접 요청한다:
  `node <대표 PC 운영 저장소>\scripts\ops\codex-handoff.mjs review <ID> --base main --repo .`
- 종료 코드 3 = Codex 를 쓸 수 없음 → "검수 대기"로 보고하고, 절대 PASS 로 보지 않는다.
- `main` 에 합치면 공개 사이트가 다시 배포된다. 코드면 합칠 때도 `claude/*` PR 로 올린다(`.claude/rules/codex-pr-gate.md`).
