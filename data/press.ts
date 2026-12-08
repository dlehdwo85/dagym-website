/**
 * 언론 보도 — 매체 · 날짜 · 기사 제목 · 원문 링크만 둔다 (대표 2026-12-09 지시: 본사 홈페이지에도 기사 싣기).
 * 기사 본문 · 사진은 옮기지 않는다 (원문 '무단전재 및 재배포 금지').
 * 기사 속 숫자는 우리 문구로 다시 쓰지 않는다 — 제목은 원문 그대로.
 *
 * ── 보도가 늘어날 때 정리 규칙 (대표 2026-12-09 지시) ──
 * 새 보도는 아래 PRESS 배열에 한 건만 추가한다. 순서는 상관없다 (날짜로 자동 정렬).
 * 화면은 건수에 따라 스스로 바뀐다:
 *   · 홈 '회사' 칸 (CompanyTeaser) — 가장 최근 1건, 한 줄 (매체 · 날짜 · 기사 보기)
 *   · 회사소개 '언론 보도' 칸       — 최근 COMPANY_PRESS_MAX 건, 더 있으면 [전체 보기]
 *   · /press (전체 목록)            — 연도별 묶음 · 최신순, 연도가 2개 이상이면 연도 바로가기
 *   · 푸터 · sitemap 의 '언론 보도' — 1건 이상일 때만 노출
 * 언론 보도는 페이지 맨 위에 두지 않는다 (대표 2026-12-09) — 회사소개에서는 마지막 칸, 문의 버튼 위.
 * kind 는 기사 말고 방송 · 수상 · 인터뷰가 생겼을 때만 적는다 (목록에 작은 표시로 보임).
 * 같은 구조: hilink-website `data/press.ts`.
 */
export type PressKind = "기사" | "방송" | "인터뷰" | "수상";

export type PressItem = {
  outlet: string;
  date: string; // YYYY-MM-DD
  title: string;
  url: string;
  kind?: PressKind; // 생략하면 기사
};

export const PRESS: PressItem[] = [
  {
    outlet: "산학뉴스",
    date: "2026-11-09",
    title: "한 달 새 시설 수익 19% 늘어난 아파트…커뮤니티 운영에 무슨 일이?",
    url: "https://www.sanhaknews.kr/news/articleView.html?idxno=21981",
  },
];

/** 회사소개 화면에 보여 줄 최대 건수 — 넘으면 [전체 보기]가 생긴다 */
export const COMPANY_PRESS_MAX = 3;

/** 최신순 */
export function pressSorted(): PressItem[] {
  return [...PRESS].sort((a, b) => b.date.localeCompare(a.date));
}

/** 최근 n건 */
export function pressLatest(n: number): PressItem[] {
  return pressSorted().slice(0, n);
}

/** 연도별 묶음 (최신 연도 먼저, 연도 안에서도 최신순) */
export function pressByYear(): { year: string; items: PressItem[] }[] {
  const groups = new Map<string, PressItem[]>();
  for (const p of pressSorted()) {
    const y = p.date.slice(0, 4);
    groups.set(y, [...(groups.get(y) ?? []), p]);
  }
  return [...groups.entries()].map(([year, items]) => ({ year, items }));
}

/** 화면 표기용 날짜 2026.11.09 */
export function pressDate(p: PressItem): string {
  return p.date.split("-").join(".");
}
