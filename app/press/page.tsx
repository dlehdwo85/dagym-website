import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { PressList } from "@/components/ui/PressList";
import { company } from "@/data/config";
import { PRESS, pressByYear } from "@/data/press";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "언론 보도",
  description: `${company.nameKo}을 다룬 언론 보도를 연도별로 모았습니다. 기사 원문으로 연결됩니다.`,
  path: "/press",
});

/**
 * 언론 보도 전체 목록 (대표 2026-12-09 — 보도가 늘어날 때 정리할 자리).
 * 연도별 묶음 · 최신순. 연도가 2개 이상이면 위에 연도 바로가기가 생긴다.
 * 매체 · 날짜 · 원문 제목 · 원문 링크만 — 본문 · 사진은 옮기지 않는다 (data/press.ts).
 */
export default function PressPage() {
  const years = pressByYear();

  return (
    <>
      <PageHero
        compact
        eyebrow="회사소개"
        en="Press"
        title="언론 보도"
        description={
          PRESS.length > 0
            ? "언론에 소개된 내용을 모았습니다. 기사를 누르면 원문이 새 창에서 열립니다."
            : "아직 등록된 보도가 없습니다."
        }
        breadcrumbs={[
          { name: "회사소개", path: "/company" },
          { name: "언론 보도", path: "/press" },
        ]}
      />

      <section className="section-y bg-white" aria-label="언론 보도 목록">
        <div className="container-x">
          <div className="max-w-4xl">
            {years.length > 1 && (
              <nav aria-label="연도 바로가기" className="mb-12 flex flex-wrap gap-2">
                {years.map((g) => (
                  <a
                    key={g.year}
                    href={`#y${g.year}`}
                    className="inline-flex h-11 items-center rounded-[4px] border border-line-strong bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-navy"
                  >
                    {g.year}년 · {g.items.length}건
                  </a>
                ))}
              </nav>
            )}

            <div className="grid gap-16">
              {years.map((g) => (
                <Reveal key={g.year}>
                  <div id={`y${g.year}`} className="scroll-mt-24">
                    <h2 className="t-h3 mb-5 flex items-baseline gap-3">
                      {g.year}년
                      <span className="text-sm font-semibold text-muted">{g.items.length}건</span>
                    </h2>
                    <PressList items={g.items} />
                  </div>
                </Reveal>
              ))}
            </div>

            <p className={years.length > 0 ? "mt-14" : undefined}>
              <Link href="/company" className="group inline-flex items-center gap-2 font-semibold text-navy">
                회사소개 보기 <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
