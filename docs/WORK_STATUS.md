# WORK_STATUS — 어느 PC에서든 이 파일을 먼저 읽는다

마지막 갱신: 2026-12-20 · 로컬 세션

전역 운영 규칙(자동 sync·자동 commit/push·안전 규칙)은 `~/.claude/CLAUDE.md`,
정본은 `dazim-hilink-integration` → `docs/development/CLAUDE_GLOBAL_WORKFLOW.md`.
세션 시작 시 SessionStart 훅이 fetch·안전한 ff-only pull·이 문서 읽기를 자동 수행한다.

## 2026-12-20 — 카톡 미리보기 그림 · 시설운영 사진 2장 · 넘김 4.5초 · 운영실적 의왕 추가 (대표 12/20)

- 카톡 · 문자로 주소를 보낼 때 뜨는 그림: 영문 회색 그림(`app/opengraph-image.tsx`) → 수영장 사진 + 한글 제목 그림(`app/opengraph-image.jpg`, Pretendard 로 미리 그려 둔 1200x630). 카카오는 미리보기를 캐시하므로 예전 그림이 보이면 카카오 공유 디버거에서 캐시 초기화.
- 시설운영 피트니스 · 골프 사진 교체(`ops-fitness-v2.webp` · `ops-golf-v2.webp`, 이름을 바꿔 이미지 캐시를 끊음): 워크인 자료실 실제 운영 단지 사진. 기구 상표는 지움, 골프 스크린 가운데 · 오른쪽에 있던 광고(상표 · 인물)는 같은 사진 왼쪽 스크린의 골프장 화면으로 바꿔 넣음.
- 사업부 사진 자동 넘김 5초 → 4.5초(`PhotoSlider` 기본값).
- 운영실적에 '의왕 대방 디에트르 센트럴' 추가(맨 앞, 대방건설 누리집의 공식 조감도 — 원본이 작아 확대). 홈은 4열 3줄(12곳)만 보여 주고 전체 13곳은 운영실적 페이지.
- GPT(gpt-6.3-astra) 이미지 검수 1회 + 고친 부분 확인 2회. 반영 안 한 것: 피트니스 오른쪽 자전거가 사진 끝에 걸림(실사 구도상 자연스러움), 골프 스크린 풍경이 비슷함(같은 사진에서만 가져올 수 있음).
- 시설시스템사업부 사진 5장 교체(대표 12/20 "아직 짜치네요" → "생성 진행"): 스피드 게이트 · 안면인식 단말기 · CCTV · 주차 차단기(차량번호 인식) · 관리 데스크. 실제 설치 사진 중 고급스럽게 쓸 것이 없어 새로 만든 예시 이미지(사람 · 글자 · 상표 없음, 캡션마다 '예시 이미지'). 예전 협력사 제품 사진(상표 가림) 5장은 지움.
  - GPT(gpt-6.3-astra) 이미지 검수 2회: 1회차 [막음] CCTV 카메라가 너무 작음 → 다시 만듦. 반영 안 한 것: 주차 번호인식기가 일반 CCTV처럼 보임(실제 번호인식 카메라도 같은 모양, 캡션으로 구분).
  - 같은 날 다시 교체(v3, 대표 "단말기·주차 차단기 어색, 다른 사진도 AI스러움"): 호텔풍 연출 대신 실제 새 아파트 현장을 휴대폰으로 찍은 느낌으로 5장 재생성. 단말기는 자동문 옆 벽 설치, 주차는 지하 진입로 접이식 차단봉 + 번호인식 카메라(배선 기둥 안). GPT 검수 1회 + 주차 다시 만든 뒤 확인 1회. 반영 안 한 것: 게이트 단말기 화면 꺼짐·관리 데스크 CCTV 화면이 비어 있음(사람 · 얼굴을 넣지 않기 위해 그대로).

## 2026-12-19 — 홈 개편: 네 사업부 + 사업부마다 사진 한 장씩 넘김 (대표 12/19 "홈페이지에 반영")

- 첫 화면: 실제 운영 단지 라운지 카페 사진(상표 지움) + 제목 '시설 운영부터 소프트웨어, 보안 시스템과 공간 향기까지.' + 네 사업부 띠(시설운영 · 솔루션 · 시설시스템 · 향기).
- '사업 분야': 사업부마다 사진 한 장씩 보여 주고 5초마다 자동으로 넘김, 끌어서 · 버튼으로 넘김, 정지 버튼(`components/group/PhotoSlider.tsx`, 데이터 `data/group.ts` `businessDivisions`).
  - 멈추는 경우: 마우스 올림 · 키보드 초점 · 누르는 중 · 화면에 30% 미만 · 정지 버튼 · 움직임 줄이기 설정.
- 사진: `public/images/divisions/` — 시설운영 7장은 워크인 자료실의 실제 운영 단지 사진(기구 · 단지 상표 지움, 색 보정).
  - 시설시스템 첫 장은 AI 도움 예시 이미지(캡션에 '예시 이미지'), 나머지는 협력사 제품 사진(상표 가림).
  - 향기는 제품 시안(캡션 옆 '실제와 다를 수 있음').
- 빠진 것: 예전 홈의 사업 구조도 · 시설 유형 카드 · 플랫폼 두 칸(부품은 `GroupSections.tsx` 에 남김). 운영실적 · 회사 · 문의 칸은 그대로.
- `vercel.json` 추가: `claude/**` 가지는 미리보기 빌드 안 만듦.
- 검증: typecheck · lint · build 통과. 로컬 `next start` 로 390 · 768 · 1280 · 1440 · 1920 가로 스크롤 0 · 콘솔 오류 0 · 이미지 404 0.
  - 사진 넘김 시험: 자동 · 끌기 양방향 · 버튼 · 끝↔처음 · 마우스 올림 정지 · 정지/재시작 · 휴대폰 밀기 · 터치 뒤 자동 재개 통과.
- GPT(gpt-6.3-astra) 검수 2회 반영. 반영 안 한 것: 사업부 4칸 반복 구성(대표 승인 시안), work-in '사내 도구' 지적(판매 제품이라 사실과 다름).
- 대표 확인 남음: 협력사 제품 사진 사용 허락.
- 12/19 대표 결정: 향기사업부 문구 '준비하고 있습니다' → '관리합니다'로 변경(PR 별도).

## 2026-12-09 — 언론 보도 싣기 (대표 12/09 "본사 홈페이지에도 넣을 수 있도록", hilink-website 와 같은 구조)

- 상태: **로컬 `main` 에 커밋만 함 — 푸시 · 운영 반영 전** (로컬 검수 세션이 확인 뒤 푸시). Codex 검수 왕복은 거치지 않음.
- 한 곳에서 관리: `data/press.ts` `PRESS` 배열에 한 건씩 추가(날짜로 자동 정렬). 지금 1건(산학뉴스 2026-11-09).
  매체 · 날짜 · 원문 제목 · 원문 링크만 싣고, 기사 본문 · 사진 · 기사 속 숫자는 옮기지 않는다.
- 보이는 곳 (맨 위에 두지 않음 — 대표 12/09):
  - 회사소개 `/company` — 마지막 칸 '언론 보도'(회사 개요 다음, 문의 위). 최근 3건(`COMPANY_PRESS_MAX`), 더 있으면 '전체 보기 (N건)'.
  - `/press` — 전체 목록, 연도별 묶음 · 최신순. 연도가 2개 이상이면 연도 바로가기가 생긴다.
  - 홈 '회사' 칸(`CompanyTeaser`) — 가장 최근 1건 한 줄(매체 · 날짜 · 기사 보기, 제목은 싣지 않음).
  - 푸터 '회사' 묶음 '언론 보도' · sitemap `/press` — 보도가 1건 이상일 때만.
- 부품: `components/ui/PressList.tsx` (회사 개요와 같은 선 목록, 색은 토큰만).
- 검증: typecheck · lint · build 통과(`/press` 정적 생성). 로컬 `next start` 로 390 · 1440 에서 회사소개 · /press · 홈 확인 — 가로 스크롤 0, 글자 겹침 0, 콘솔 오류 0.
- 다음: 푸시 뒤 운영(www.dagym-in.co.kr)에서 `/press` · `/company#press` · sitemap 확인.

## 2026-11-20 — 구글에서 '회사소개'가 홈보다 먼저 나옴 → 홈 제목·설명 보강 (대표 요청)

- 확인: 홈은 이미 색인됨(사이트 검색 1번째)·대표 주소·index,follow 정상. 홈이 빠진 게 아니라 그 검색어에 구글이 /company 를 고른 상황.
- 고친 것: 홈 title '주식회사 다짐 공식 홈페이지 | 커뮤니티·피트니스 시설 위탁운영', description 에 '공식 홈페이지'·'회사소개·사업영역·운영 사례·문의' 넣음(data/config.ts). 회사 구조화 데이터 설명은 orgDescription 으로 분리해 예전 문장 유지(lib/seo.ts).
- 홈 h1 안에 'DAGYM · 주식회사 다짐' 줄을 넣음(components/group/GroupSections.tsx, 보이는 모양 같음 — 390·1440 운영 대비 픽셀 차이 0.3% 이하).
- 근거(서치 콘솔 90일): 검색어 '다짐' 노출 — 회사소개 20회(평균 7.2위) · 홈 3회(6.3위), 'dagym' — 회사소개 11 · 홈 7. 회사소개는 노출 81·클릭 0, 홈은 노출 64·클릭 11.
- 11/20 서치 콘솔 URL 검사 › 홈 '색인 생성 요청' 완료(우선 크롤링 대기열).
- 다음: 구글 반영은 며칠~몇 주, 순서는 구글이 정함(보장 못 함).

## 2026-11-02 — /hilink에 '하이링크 공식 홈페이지' 링크 추가 (네이버 검색 신뢰 신호)

- 네이버 '하이링크' 검색에서 hi-link.co.kr은 4위(1위 (주)하이링크 산업용 무선 · 2위 자사 Google Play ·
  3위 잡코리아 (주)하이링크솔루션). 운영사 사이트(dagym-in.co.kr)에서 hi-link.co.kr로 가는 링크가
  하나도 없었음 → /hilink 히어로에 '하이링크 공식 홈페이지' 링크(https://www.hi-link.co.kr) 추가.

## 2026-10-28 — HI-LINK 아이콘 아래쪽 잘림 수정 (대표 요청)

- ✅ `public/images/brand/hilink-icon.png`가 hilink-website의 **잘림 수정 전 앱 아이콘과 동일 파일**
  (md5 일치)이었음 → hilink-website `6e75e04`에서 공식 원본 기준으로 복원한 앱 아이콘(512×512)으로 교체.
- ✅ 이미지 캐시 끊기: 새 파일 `hilink-icon-v2.png`를 만들고 `data/group.ts` `platformLogos.hilink`를
  v2로 변경(Vercel 이미지 최적화 캐시는 원본 주소 기준이라 같은 이름 교체만으로는 예전 그림이 남을 수 있음).
  옛 이름 파일도 수정본으로 교체해 두어 어디서 불러도 정상.
- ❓ 상단 DAGYM 로고 · 파비콘(`app/icon.svg` "D"): **정식 DAGYM 로고 파일이 없음** — dagym-website·
  dagym-workspace·hilink-website·예전 dagym1.com(Wix 기본 아이콘) 모두 확인. 로고를 임의 제작하지 않음.
  대표가 공식 로고(가능하면 SVG, 없으면 투명 PNG + 흰색 버전)를 주면 `data/config.ts` `brandAssets.dagym`/
  `dagymWhite`에 등록 → 헤더·푸터가 자동으로 이미지 로고로 바뀜(Logo.tsx가 이미 지원). 파비콘도 같은 파일로 교체.

## 2026-10-23 (2) — 로컬 운영 확인 후속

- ✅ 움직임 줄이기 설정: 등장 효과 요소(`[data-reveal]`)를 CSS로 처음부터 표시(페이드 없음). 홈 · 회사소개 · 사업영역 상세 390 · 1440에서 스크롤 전 숨김 0개, 화면 오류 0.
- ❓ 휴대폰 390 '빈 src 이미지 1개': 로컬 빌드에서 재현 안 됨, 사이트 코드에 `<img>` 직접 사용 없음(모두 next/image). 운영에서만 보이면 광고 · 분석 스크립트가 넣은 추적 픽셀일 가능성 → 해당 `<img>`의 부모 HTML을 주면 확인.
- ⏸ 보류(대표 확인 필요):
  - 워크인 사이트별 집계(`/api/workin-event`) · 문의 전송 주소를 `www.work-in.dev` 로 변경 — 이 세션에서 새 도메인을 확인할 수 없었음. 문의 개인정보와 서버 토큰이 가는 주소라 대표가 "work-in.dev 가 워크인 정식 주소"라고 확인하면 진행.
  - `kit/claude-company-kit` main 병합 — Claude 동작 설정이라 대표 확인 후.

## 2026-10-23 — 디자인 검수 · 'AI 티' 정리 (로컬 세션 요청, 대표 10/23 지시)

- **DESIGN.md** (저장소 루트) 신설 — 색 역할 · 대비 측정값 · 글자 단계 · 간격 · 모서리 · 움직임 · 부품 상태 · 사진 · 문구 기준. 값은 코드에서 측정.
- 고친 것 (심각한 순):

| 화면 · 위치 | 전 | 후 | 이유 |
|---|---|---|---|
| 모든 페이지 (움직임 줄이기 설정 사용자) | `Reveal` 이 서버 · 브라우저 화면이 달라 **회사소개 상단 등 내용이 투명(안 보임)**, 사업영역 상세는 화면 오류(React #418) | 같은 구조로 그리고 시간만 0 → 바로 보임, 오류 0 | 접근성 · 실제 고장 |
| 페이지 상단(PageHero) · 사업영역 상세 상단 | 빛나는 구슬 + 격자 장식 | 단색 네이비 + 1px 선 | 'AI 티' 점검표 1번 |
| 코드 전체 | 색 값 `#9dbcf0` 직접 19곳 | 토큰 `accent-on-dark` | 디자인 기준(토큰만) |
| 움직임 | 등장 0.7초 · 이미지 1.25~1.8초 · 버튼 0.45초 · 사진 확대 0.7~0.9초 | 모두 0.3초 이내 ease-out (숫자 세기 0.8초) | emil-design-eng 기준 |
| 시설 사진 · 푸터 | AI 생성 이미지 표시 없음 | "AI 도움을 받아 제작한 예시 이미지" 표시 | kit-ko-copy 1절 |
| 푸터 보조 글자 | 흰 45% (대비 4.2) | 흰 60% (6.5) | 본문 대비 4.5 이상 |

- 전 · 후 비교: `docs/design-review/2026-10-23/cmp-*.jpg` (왼쪽 전 · 오른쪽 후, 움직임 줄이기 설정으로 촬영).
  390 · 768 · 1440 × 홈 · 회사소개 · 사업영역 상세 · HILINK 전체 화면 확인: 가로 스크롤 0, 화면 오류 0.
- 문구 점검(kit-ko-copy): 최고 · 1위 · 100% · 혁신 등 금지 표현 없음. 워크인 요금 문구는 사이트에 없음(14일 무료 체험 기준 유지).
- **남은 것**
  - `kit/claude-company-kit` 브랜치(.claude/ 스킬 · 에이전트 · 규칙) main 병합 — Claude 동작 설정이라 **대표 확인 후** 병합 (다른 세션 요청만으로는 병합하지 않음).
  - design-taste-frontend(Taste) 정밀 리디자인은 키트 병합 후 홈 · 회사소개부터.
  - HILINK 설명 그림(`components/hilink/AdminConcept · FaceFlow`)은 앱 화면 재현이라 색 값 직접 사용 — 예외로 DESIGN.md에 기록.

## 2026-10-15 — 기업형 홈 · 플랫폼(HILINK · work-in) · 하위 페이지 기업형 톤 (대표 승인)

- 홈: `GroupHero → BusinessStructure → FacilityPortfolio → PlatformSuite → OurOperations → CompanyTeaser → CTA`
  (`components/group/GroupSections.tsx`, 데이터 `data/group.ts`). 메뉴 'HILINK' → '플랫폼'.
- 워크인 표기는 **`work-in`** (대표 지시). `data/group.ts` `platforms` 에서 `status: "coming-soon"` →
  출시 시 `"live"` + `href` 만 넣으면 홈 · 메뉴가 '서비스 중'으로 바뀐다.
- **12/29 work-in 출시 반영(대표 지시)**: `status: "live"` + `href: WORKIN_URL`(https://www.work-in.dev, 새 창). 머리 '플랫폼' 메뉴의 '출시 예정' 표시가 사라지고 'work-in 바로가기'가 생김. HILINK 전용 메뉴 · 데모 화면은 이름(`p.name`)으로 구분.
- 로고: `public/images/brand/hilink-icon.png`(hilink-website 공식 앱 아이콘) ·
  `workin-icon.svg`(dagym-workspace 공식 아이콘). `PlatformIcon` (components/ui/Logo.tsx).
- 하위 페이지: `PageHero` 를 네이비 기업형 밴드로 변경(문구 변경 없음), `/business/[slug]` Hero 동일 톤.
- 홈 이미지 6장(`public/images/group/*`)은 Higgsfield 생성 이미지 — `provenance: "generated"`, "시설 유형 예시" 표기.

## 2026-10-14 — 문의 → 워크인(업무관리) 자동 등록 (워크인 16차, 대표 승인)

- `app/contact/actions.ts` 가 Supabase 저장·이메일 알림 뒤 `lib/workin-forward.ts` 로
  `https://dagym-workspace.vercel.app/api/integrations/inquiries` 에 문의를 보낸다
  (Bearer `WORKIN_INQUIRY_TOKEN`, `after()` 로 응답 이후 전송, 3초 timeout, 실패해도 접수 결과 불변, 개인정보 로그 없음).
- **토큰 env 가 없으면 아무 동작도 하지 않는다.** 대표가 워크인 플랫폼 운영 → "웹사이트 문의 연동"에서
  다짐 토큰을 발급해 Vercel Production env `WORKIN_INQUIRY_TOKEN` 에 넣고 재배포하면 켜진다.
- 보내는 값: lead_id · source=`dagym-web` · inquiry_type(한글 유형명, 코드는 inquiry_type_code) · organization · region · facility_scale · name · phone ·
  email · organization_type · services[] · current_operation · message · conversion_page · landing_page · referrer ·
  utm_* · device_type · submitted_at. 워크인은 lead_id 로 중복 등록을 막는다.

## 현재 상태

| 항목 | 값 |
|---|---|
| Production commit | `46937e3` (2026-10-01) — GitHub deployments API 확인 |
| main | `46937e3` · 로컬·origin·Production 일치 |
| 공식 도메인 | https://www.dagym-in.co.kr (HTTP 200 확인) |
| Vercel 프로젝트 | **`dagym-website-3532`** · Production branch `main` |
| ⚠️ GitHub default branch | `claude/brave-noether-fg54wo` — **fresh clone 후 반드시 `git checkout main`** |

검증 명령: `npm run typecheck` · `npm run lint` · `npm run build`

## 🔴 Vercel 프로젝트 혼동 주의

| Vercel 프로젝트 | 연결 GitHub | 실제 |
|---|---|---|
| **`dagym-website-3532`** | `dlehdwo85/dagym-website` | ✅ **진짜 DAGYM 사이트** (www.dagym-in.co.kr) |
| `dagym-website` | **`dlehdwo85/sales-os`** | ❌ DAGYM 사이트가 아님 |

이름만 보고 `dagym-website` 프로젝트를 건드리지 않는다. 작업 전 `link.repo`를 확인한다.

## 최근 완료

- Google Ads 전환추적 준비
- 메타 설명 80자 이내 정리 — 홈 설명 · OG · Twitter 통일
- 레거시 dagym1.com 사진·영상 재활용 준비, 시설 미디어 갤러리·영상 플레이어

## 남은 작업 / 다음

- `/cases` 및 운영개선 관련 후속 작업
- 문의 → HILINK CRM 연결은 `CONTACT_WEBHOOK_URL` + Resend(`CONTACT_EMAIL_TO`) 경로.
  문의 유형에 `hilink`("HILINK 도입")가 있다 — `lib/contact.ts`.

## 주의사항

- 이 repo는 Supabase를 실제로 사용한다(`NEXT_PUBLIC_SUPABASE_URL` 참조 있음).
  `dazim-hilink-integration`에서 미사용 Supabase 변수를 정리했지만 **이 프로젝트의 변수는 건드리지 않는다.**
- 환경변수: `CONTACT_EMAIL_FROM` · `CONTACT_EMAIL_TO` · `CONTACT_WEBHOOK_URL` ·
  `RESEND_API_KEY` · `NEXT_PUBLIC_SITE_URL` · `NEXT_PUBLIC_SHOW_PHOTO_SLOTS`
  (값은 기록하지 않는다.)
