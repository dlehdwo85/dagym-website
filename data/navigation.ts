import { businessAreas } from "./business";
import { PRESS } from "./press";
import { publishedProjects } from "./projects";

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; en: string; href: string; mega?: "business" | "hilink"; children?: NavChild[] };

/** 운영 사례는 확인된 현장이 있을 때만 메뉴에 노출 */
const hasProjects = publishedProjects.length > 0;
/** 언론 보도는 등록된 보도가 있을 때만 푸터에 노출 (data/press.ts) */
const hasPress = PRESS.length > 0;

export const mainNav: NavItem[] = [
  { label: "회사소개", en: "Company", href: "/company" },
  {
    label: "사업영역",
    en: "Business",
    href: "/business",
    mega: "business",
    children: businessAreas.map((b) => ({ label: b.title, href: b.href })),
  },
  { label: "운영 개선", en: "Transformation", href: "/cases" },
  { label: "플랫폼", en: "Platform", href: "/hilink", mega: "hilink" },
  ...(hasProjects ? [{ label: "운영실적", en: "Track record", href: "/projects" }] : []),
  { label: "인사이트", en: "Insight", href: "/insight" },
];

export const footerNav: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "사업영역",
    links: [...businessAreas.map((b) => ({ label: b.title, href: b.href })), { label: "시설시스템 (안면인식 · CCTV · 주차관제)", href: "/business/facility-system" }, { label: "ODESTAY 공간 향기 관리", href: "https://www.odestay.com" }],
  },
  {
    title: "회사",
    links: [
      { label: "회사소개", href: "/company" },
      { label: "운영 개선 사례", href: "/cases" },
      { label: "HILINK", href: "/hilink" },
      ...(hasProjects ? [{ label: "운영실적", href: "/projects" }] : []),
      { label: "자주 묻는 질문", href: "/insight" },
      ...(hasPress ? [{ label: "언론 보도", href: "/press" }] : []),
    ],
  },
  {
    title: "문의",
    links: [
      { label: "운영 상담 문의", href: "/contact?type=operation" },
      { label: "운영 진단 · 컨설팅 문의", href: "/contact?type=consulting" },
      { label: "HILINK 도입 문의", href: "/contact?type=hilink" },
    ],
  },
];
