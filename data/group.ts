import type { PhotoId } from "./photos";
import type { Slide } from "@/components/group/PhotoSlider";

/**
 * 기업형 홈 — 사업 부문 구조 (시설 운영 · 플랫폼)
 * 운영 시설 유형은 "제공 · 제안 범위"이며 실적이 아닙니다. 실적은 /projects 에서만 다룹니다.
 */

export const groupHero = {
  eyebrow: "DAGYM · 주식회사 다짐",
  title: "시설 운영부터 소프트웨어,\n보안 시스템과 공간 향기까지.",
  lead: "주식회사 다짐은 시설 위탁운영, 운영 소프트웨어, 안면인식 · CCTV 보안 시스템, 공간 향기 관리까지 네 개 사업부가 함께 맡습니다.",
  /** 실제 운영 단지 라운지 카페 (단지 카페 상표는 지움) — 대표 12/19 'AI 느낌 최소화' */
  image: "/images/group/hero-lounge.webp",
  imageAlt: "다짐이 운영하는 공동주택 커뮤니티 라운지 카페",
  ctas: [
    { label: "사업 문의하기", href: "/contact" },
    { label: "사업 분야 보기", href: "#divisions" },
  ],
};

/** work-in(워크인) 서비스 주소 — 출시됨(대표 12/29) */
export const WORKIN_URL = "https://www.work-in.dev";

export type Division = {
  no: string;
  en: string;
  title: string;
  lead: string;
  units: { name: string; body: string; href?: string; status?: "live" | "coming-soon"; logo?: string }[];
};

/** 플랫폼 로고 (앱 아이콘) — HILINK: hilink-website 공식 앱 아이콘 · work-in: 워크인 서비스 공식 아이콘 */
export const platformLogos = {
  hilink: "/images/brand/hilink-icon-v2.png", // v2: 심볼 아래쪽 잘림 수정본 — 파일명 변경으로 이미지 캐시를 끊는다
  workin: "/images/brand/workin-icon.svg",
} as const;

/** 두 사업 부문 */
export const divisions: Division[] = [
  {
    no: "01",
    en: "Facility Operation",
    title: "시설 운영 부문",
    lead: "다양한 시설의 운영 계획부터 인력 · 프로그램 · 정산 관리까지 본사 운영체계로 맡습니다.",
    units: [
      { name: "위탁운영", body: "커뮤니티 · 피트니스 · 공용 시설 전체 또는 일부 운영", href: "/business" },
      { name: "운영 컨설팅", body: "현장 진단 · 개선안 · 입주 전 운영 준비", href: "/business/consulting" },
      { name: "시설 지원", body: "기구 보강 · 스크린골프 · 공간 환경 개선", href: "/business/equipment" },
    ],
  },
  {
    no: "02",
    en: "Platform",
    title: "플랫폼 부문",
    lead: "다짐이 보유 · 운영하는 플랫폼으로 시설 운영과 회사 업무를 연결합니다.",
    units: [
      { name: "HILINK", body: "회원 · 출입 · 예약 · 결제를 연결하는 커뮤니티 운영 플랫폼", href: "/hilink", status: "live", logo: platformLogos.hilink },
      { name: "work-in", body: "업무 · 일정 · 알림을 한 곳에서 관리하는 업무 플랫폼", href: WORKIN_URL, status: "live", logo: platformLogos.workin },
    ],
  },
];

/** 운영 · 제안 시설 유형 */
export const facilityTypes: { title: string; en: string; body: string; photo: PhotoId; href: string }[] = [
  { title: "공동주택", en: "Residential", body: "아파트 커뮤니티센터 전체 운영", photo: "group-apartment", href: "/business/apartment-community" },
  { title: "오피스텔 · 레지던스", en: "Residence", body: "입주자 공용 시설 · 라운지 운영", photo: "group-residence", href: "/business/community-facility" },
  { title: "호텔", en: "Hospitality", body: "피트니스 · 웰니스 · 부대시설 운영", photo: "group-hotel", href: "/business/community-facility" },
  { title: "기업 · 산업단지", en: "Corporate", body: "임직원 복지시설 · 사내 피트니스 운영", photo: "group-industrial", href: "/business/community-facility" },
];

export type Platform = {
  name: string;
  en: string;
  tagline: string;
  body: string;
  features: string[];
  status: "live" | "coming-soon";
  href?: string;
  logo: string;
};

/** 플랫폼 — status 가 coming-soon 이면 링크 없이 "출시 예정"으로 표시. work-in 은 출시(대표 12/29) — 바깥 주소(WORKIN_URL)로 새 창 연결 */
export const platforms: Platform[] = [
  {
    name: "HILINK",
    en: "Community Operation Platform",
    tagline: "커뮤니티 운영 플랫폼",
    body: "입주민 앱과 관리자 화면으로 회원 · 출입 · 예약 · 결제 · 운영 데이터를 한 시스템에서 관리합니다.",
    features: ["회원 · 이용권", "안면인식 출입 연동", "시설 예약", "결제 · 정산 자료"],
    status: "live",
    href: "/hilink",
    logo: platformLogos.hilink,
  },
  {
    name: "work-in",
    en: "워크인 · Work Platform",
    tagline: "업무 · 일정 · 알림 플랫폼",
    body: "업무와 일정을 한 곳에서 관리하고, 필요한 시간에 정확히 알림을 받는 업무 플랫폼입니다.",
    features: ["음성으로 업무 등록", "정확한 시간 알림", "업무 = 일정 캘린더", "AI 정리 · 요약"],
    status: "live",
    href: WORKIN_URL,
    logo: platformLogos.workin,
  },
];

/**
 * 홈 — 네 사업부 (대표 12/18 개편 시안 · 12/19 '홈페이지에 반영')
 * 사진은 사업부마다 한 장씩 넘겨 보여 준다(PhotoSlider).
 *  - 시설운영: 실제 운영 단지 사진(워크인 자료실 '다짐홈페이지' 등), 기구 · 단지 상표는 지움
 *  - 시설시스템: 첫 장은 AI 도움을 받은 예시 이미지(캡션에 '예시 이미지' 표시), 나머지는 협력사 제품 사진(상표 가림 — 대표 12/18 지시)
 *  - 향기: 제품 시안 이미지(사진 아래 '실제와 다를 수 있음' 표시)
 */
export type BusinessDivision = {
  key: string;
  title: string;
  sub?: string;
  body: string;
  items: string[];
  link: { label: string; href: string; external?: boolean };
  slides: Slide[];
  note?: string;
};

const D = "/images/divisions";

export const businessDivisions: BusinessDivision[] = [
  {
    key: "operation",
    title: "시설운영사업부",
    body: "수영장 · 피트니스 · 골프 · 게스트하우스 · 독서실 등 주민 공동시설과 기업 · 호텔 부대시설을 인력 · 프로그램 · 정산까지 위탁 운영합니다.",
    items: ["커뮤니티 시설 위탁운영", "기업 · 호텔 부대시설 운영", "운영 진단 · 컨설팅", "시설 · 기구 지원"],
    link: { label: "시설운영사업부 보기", href: "/business" },
    slides: [
      { src: `${D}/ops-pool.webp`, alt: "다짐이 운영하는 단지의 실내 수영장", caption: "실내 수영장" },
      { src: `${D}/ops-fitness-v2.webp`, alt: "창가를 따라 유산소 기구가 놓인 커뮤니티 피트니스센터", caption: "피트니스" },
      { src: `${D}/ops-pilates.webp`, alt: "리포머 기구가 놓인 필라테스실", caption: "필라테스", position: "60% center" },
      { src: `${D}/ops-golf-v2.webp`, alt: "스크린 타석이 길게 이어진 실내 골프 연습장", caption: "실내 골프 연습장" },
      { src: `${D}/ops-guesthouse.webp`, alt: "거실과 주방이 있는 게스트하우스 객실", caption: "게스트하우스" },
      { src: `${D}/ops-library.webp`, alt: "책장과 열람 테이블이 있는 작은도서관", caption: "작은도서관" },
      { src: `${D}/ops-lounge.webp`, alt: "창가에 의자가 놓인 커뮤니티 라운지", caption: "라운지" },
    ],
  },
  {
    key: "solution",
    title: "솔루션사업부",
    body: "현장 운영을 데이터로 관리하는 소프트웨어를 공급합니다. 입주민 회원 · 예약 · 출입 · 정산과 회사 업무 · 일정을 하나로 연결합니다.",
    items: ["HILINK — 입주민 커뮤니티 운영 플랫폼", "work-in — 회사 업무 · 일정 플랫폼", "구축 · 납품 · 유지보수"],
    link: { label: "HILINK 보기", href: "/hilink" },
    slides: [],
  },
  {
    key: "systems",
    title: "시설시스템사업부",
    sub: "주식회사 다짐 하이링크 지점",
    body: "안면인식 단말기와 출입 게이트, CCTV, 주차관제 장비를 공급 · 설치하고, 설치한 시스템을 유지보수합니다.",
    items: ["안면인식 단말기 · 출입통제", "CCTV 설치", "주차관제", "유지보수"],
    link: { label: "시설시스템사업부 보기", href: "/business/facility-system" },
    slides: [
      { src: `${D}/sys-gate-v3.webp`, alt: "피트니스센터 입구의 안면인식 스피드 게이트 (예시 이미지)", caption: "안면인식 스피드 게이트 · 예시 이미지" },
      { src: `${D}/sys-terminal-v3.webp`, alt: "자동문 옆 벽에 단 안면인식 출입 단말기 (예시 이미지)", caption: "안면인식 단말기 · 예시 이미지" },
      { src: `${D}/sys-cctv-v3.webp`, alt: "커뮤니티 복도 천장의 CCTV 카메라 (예시 이미지)", caption: "CCTV · 예시 이미지" },
      { src: `${D}/sys-parking-v4.webp`, alt: "지하주차장 진입로 위의 차단기와 차량번호 인식 카메라 (예시 이미지)", caption: "주차 차단기 · 차량번호 인식 · 예시 이미지" }, // 대표 12/21: 접이식 관절이 이상함 → 곧은 차단봉(v4)
      { src: `${D}/sys-desk-v3.webp`, alt: "커뮤니티센터 관리 데스크와 CCTV 화면 (예시 이미지)", caption: "관리 데스크 · 예시 이미지" },
    ],
  },
  {
    key: "scent",
    title: "향기사업부",
    sub: "브랜드 ODESTAY",
    body: "매장과 시설에 맞는 향기 기기와 향을 정해 설치하고, 오일 보충과 점검을 정기 방문으로 관리합니다.",
    items: ["공간 향기 관리", "기기 설치", "오일 보충 · 정기 점검", "구독 · 렌탈"],
    link: { label: "ODESTAY 사이트 보기", href: "https://www.odestay.com", external: true },
    // 대표 12/21 '기기만 덩그러니' → 실제 공간에 설치한 모습을 먼저 보여 준다
    slides: [
      { src: `${D}/scent-space-wall.webp`, alt: "피트니스센터 안내데스크 옆 벽에 단 벽걸이형 향기 기기", caption: "벽걸이형 · 안내데스크 옆 벽" },
      { src: `${D}/scent-space-stand.webp`, alt: "라운지 소파 옆에 세운 스탠드형 향기 기기", caption: "스탠드형 · 라운지" },
      { src: `${D}/scent-lineup.webp`, alt: "ODESTAY 향기 기기 — 타워형 1대와 벽걸이형 2대", caption: "오드타워 · 오드월 블랙 · 오드월 화이트" },
    ],
    note: "제품 시안 이미지 · 실제와 다를 수 있음",
  },
];
