import { ArrowUpRight } from "lucide-react";
import { pressDate, type PressItem } from "@/data/press";

/**
 * 언론 보도 목록 — 한 줄에 매체 · 날짜 · 원문 제목 · 원문 링크.
 * 회사소개(최근 몇 건)와 /press(전체)에서 같은 모양으로 쓴다.
 * 기사 본문 · 사진은 옮기지 않는다 (data/press.ts 규칙). 모양은 회사 개요 · 연혁 목록과 같은 선 목록.
 */
export function PressList({ items }: { items: PressItem[] }) {
  return (
    <ul className="border-t border-navy">
      {items.map((p) => (
        <li key={p.url} className="border-b border-line">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8"
          >
            <span className="block min-w-0">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-bold text-accent">{p.outlet}</span>
                {p.kind && p.kind !== "기사" && (
                  <span className="rounded-[2px] bg-accent-soft px-1.5 py-0.5 text-xs font-bold text-navy">{p.kind}</span>
                )}
                <time dateTime={p.date} className="tabular-nums text-muted">
                  {pressDate(p)}
                </time>
              </span>
              <span className="t-h4 mt-2 block break-keep text-ink">{p.title}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-navy">
              <span className="link-underline">기사 보기</span>
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(새 창)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
