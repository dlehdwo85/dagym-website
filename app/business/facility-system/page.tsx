import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PhotoSlider } from "@/components/group/PhotoSlider";
import { facilitySystem } from "@/data/facilitySystem";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const f = facilitySystem;

export const metadata: Metadata = pageMetadata({
  title: f.metaTitle,
  description: f.metaDescription,
  path: f.href,
  keywords: f.keywords,
});

/**
 * 시설시스템사업부 (주식회사 다짐 하이링크 지점) — 대표 12/21 '사업영역 메뉴에 넣어 달라'
 * Hero(사진 넘김) → 큰 문장 → 맡는 일 4 → 진행 순서 4 → HILINK 연결 · 맡기는 방식 → 문의
 * 사진은 모두 예시 이미지(캡션에 표시). 실적 · 숫자는 쓰지 않는다.
 */
export default function FacilitySystemPage() {
  const contactHref = "/contact?type=systems";
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: f.title, description: f.metaDescription, path: f.href, serviceType: f.metaTitle })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "사업영역", path: "/business" },
          { name: f.title, path: f.href },
        ])}
      />

      {/* HERO */}
      <section className="bg-navy-deep text-white" aria-labelledby="sys-title">
        <div className="container-x grid gap-10 pb-14 pt-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-20 lg:pt-32">
          <Reveal className="lg:col-span-5">
            <nav aria-label="현재 위치">
              <ol className="flex items-center gap-1 text-[0.8125rem] text-white/55">
                <li>
                  <Link href="/business" className="hover:text-white">
                    사업영역
                  </Link>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="size-3" aria-hidden />
                  <span aria-current="page" className="text-white/90">
                    시설시스템
                  </span>
                </li>
              </ol>
            </nav>
            <p className="label-en mt-8 font-semibold tracking-[0.14em] text-accent-on-dark lg:mt-10">{f.eyebrow}</p>
            <h1 id="sys-title" className="t-h1 mt-4 whitespace-pre-line break-keep text-white">
              {f.heroTitle}
            </h1>
            <p className="t-lead mt-5 text-white/75">{f.heroLead}</p>
            <p className="mt-4 text-sm text-white/55">{f.unit}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href={contactHref} variant="white" size="lg" track="business_page">
                시설시스템 문의
              </ButtonLink>
              <Link href="/hilink" className="group inline-flex items-center gap-2 font-semibold text-white">
                HILINK 보기 <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <PhotoSlider slides={f.slides} label="시설시스템 장비 사진" tone="dark" sizes="(min-width: 1024px) 700px, 100vw" />
          </div>
        </div>
      </section>

      {/* 큰 문장 */}
      <section className="bg-white" aria-labelledby="statement-title">
        <Reveal className="container-x grid gap-6 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
          <h2 id="statement-title" className="t-section whitespace-pre-line lg:col-span-7">
            {f.statement.title}
          </h2>
          <p className="t-lead text-body lg:col-span-5 lg:self-end">{f.statement.body}</p>
        </Reveal>
      </section>

      {/* 맡는 일 */}
      <section className="bg-mist" aria-labelledby="scope-title">
        <div className="container-x py-20 lg:py-28">
          <Reveal>
            <h2 id="scope-title" className="t-section">
              맡는 일
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            {f.scope.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.05} className="border-t-2 border-navy pt-5">
                <p className="text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h4 mt-2 break-keep">{s.title}</h3>
                <p className="t-small mt-2 text-body">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 진행 순서 */}
      <section className="bg-white" aria-labelledby="process-title">
        <div className="container-x py-20 lg:py-28">
          <Reveal>
            <h2 id="process-title" className="t-section">
              진행 순서
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {f.process.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.05}>
                <p className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-[4px] bg-navy text-sm font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                  {i < f.process.length - 1 && <span className="hidden h-px flex-1 bg-line-strong lg:block" aria-hidden />}
                </p>
                <h3 className="t-h4 mt-4">{s.title}</h3>
                <p className="t-small mt-1.5 text-body">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* HILINK 연결 · 맡기는 방식 */}
      <section className="border-t border-line bg-white">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-semibold">HILINK와 연결</p>
            <p className="t-small mt-3 max-w-2xl text-body">{f.hilink}</p>
            <Link href="/hilink" className="group mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-navy">
              HILINK 보기 <ArrowRight className="btn-arrow size-4" aria-hidden />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <p className="font-semibold">맡기는 방식</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-body">
              {f.engagement.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="시설시스템 문의"
        title={f.ctaTitle}
        description="시설 위치와 필요한 장비(출입 · CCTV · 주차)를 알려주시면 현장을 확인하고 장비 구성과 견적을 안내드립니다."
        primary={{ label: "시설시스템 문의", href: contactHref }}
        secondary={{ label: "HILINK 도입 문의", href: "/contact?type=hilink" }}
        track="business_page"
      />
    </>
  );
}
