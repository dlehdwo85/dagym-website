import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DemoPhone } from "@/components/hilink/DemoPhone";
import { PhotoSlider } from "@/components/group/PhotoSlider";
import { businessDivisions, type BusinessDivision } from "@/data/group";
import { cn } from "@/lib/cn";

/** 솔루션사업부 그림 — HILINK 입주민 앱 화면 두 장 (사진 넘김 칸과 같은 3:2 틀) */
function SolutionVisual() {
  return (
    <div>
      <div className="relative flex aspect-[4/3] items-center justify-center gap-4 overflow-hidden rounded-[4px] bg-navy-deep px-5 sm:aspect-[3/2] sm:gap-5 sm:px-6">
        <DemoPhone id="community" className="w-[38%] max-w-[10rem] shadow-none sm:w-[26%]" sizes="170px" />
        <DemoPhone id="passes" className="w-[38%] max-w-[10rem] shadow-none sm:w-[26%]" sizes="170px" />
      </div>
      <p className="mt-3.5 flex min-h-[2.25rem] items-center text-[0.9375rem] font-semibold text-ink">HILINK 입주민 앱 화면</p>
    </div>
  );
}

function DivisionRow({ d, reverse }: { d: BusinessDivision; reverse: boolean }) {
  const ext = d.link.external;
  return (
    <div
      id={`division-${d.key}`}
      className={cn(
        "grid scroll-mt-24 gap-8 border-t border-line py-12 first:border-t-0 first:pt-2 lg:items-center lg:gap-16 lg:py-14 lg:first:pt-4",
        reverse ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]",
      )}
    >
      <Reveal className={cn("min-w-0", reverse && "lg:order-2")}>
        {d.slides.length > 0 ? <PhotoSlider slides={d.slides} label={`${d.title} 사진`} note={d.note} /> : <SolutionVisual />}
      </Reveal>
      <Reveal delay={0.06} className="min-w-0">
        <h3 className="text-[1.625rem] font-bold leading-tight tracking-[-0.02em] text-ink lg:text-[1.875rem]">{d.title}</h3>
        {d.sub && <p className="mt-1.5 text-sm text-steel">{d.sub}</p>}
        <p className="t-body mt-5 break-keep text-body">{d.body}</p>
        <ul className="mt-6 border-t border-line">
          {d.items.map((it) => (
            <li key={it} className="border-b border-line py-3 text-[0.9375rem] text-ink">
              {it}
            </li>
          ))}
        </ul>
        {ext ? (
          <a href={d.link.href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-1.5 font-semibold text-navy">
            <span className="link-underline">{d.link.label}</span>
            <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">(새 창)</span>
          </a>
        ) : (
          <Link href={d.link.href} className="mt-7 inline-block font-semibold text-navy">
            <span className="link-underline">{d.link.label}</span>
          </Link>
        )}
      </Reveal>
    </div>
  );
}

/** 홈 — 네 사업부 (사업부마다 사진 한 장씩 넘김) · 대표 12/19 개편 */
export function DivisionShowcase() {
  return (
    <section id="divisions" className="scroll-mt-20 bg-white py-20 lg:py-28" aria-labelledby="divisions-title">
      <div className="container-x">
        <Reveal>
          <h2 id="divisions-title" className="t-section">
            사업 분야
          </h2>
        </Reveal>
        <div className="mt-6 lg:mt-8">
          {businessDivisions.map((d, i) => (
            <DivisionRow key={d.key} d={d} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
