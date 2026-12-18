import type { Metadata } from "next";
import { OurOperations } from "@/components/home/OurOperations";
import { CompanyTeaser, GroupHero } from "@/components/group/GroupSections";
import { DivisionShowcase } from "@/components/group/DivisionShowcase";
import { CTASection } from "@/components/sections/CTASection";
import { siteConfig } from "@/data/config";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: absoluteUrl("/") },
};

/**
 * HOME (기업형) — 회사 · 네 사업부 → 사업 분야(사업부마다 사진 한 장씩 넘김) → 운영실적 → 회사 → 문의
 * 2026-12-19 대표 승인 개편: 시설운영 · 솔루션 · 시설시스템(하이링크 지점) · 향기(ODESTAY)
 */
export default function HomePage() {
  return (
    <>
      <GroupHero />
      <DivisionShowcase />
      <OurOperations />
      <CompanyTeaser />
      <CTASection track="cta_banner" />
    </>
  );
}
