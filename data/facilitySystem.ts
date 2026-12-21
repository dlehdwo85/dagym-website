import { businessDivisions } from "./group";

/**
 * 시설시스템사업부 소개 (/business/facility-system) — 대표 12/21 '사업영역 메뉴에 시설시스템사업부도 넣기'
 * 주식회사 다짐 하이링크 지점이 맡는다. 실적 · 숫자는 쓰지 않고, 사진은 모두 예시 이미지다(캡션에 표시).
 */
export const facilitySystem = {
  href: "/business/facility-system",
  title: "시설시스템사업부",
  menuTitle: "시설시스템 구축 · 유지보수",
  menuLine: "안면인식 출입 · CCTV · 주차관제 장비 공급 · 설치와 유지보수",
  unit: "주식회사 다짐 하이링크 지점",
  metaTitle: "안면인식 출입 · CCTV · 주차관제 구축",
  metaDescription:
    "주식회사 다짐 시설시스템사업부(하이링크 지점) — 안면인식 단말기 · 출입 게이트, CCTV, 주차관제(차량번호 인식 · 차단기) 공급 · 설치와 유지보수.",
  keywords: ["안면인식 출입통제", "안면인식 스피드게이트", "아파트 CCTV 설치", "주차관제 시스템", "차량번호 인식 차단기", "커뮤니티 출입통제"],
  eyebrow: "FACILITY SYSTEM · ACCESS · CCTV · PARKING",
  heroTitle: "안면인식 출입 · CCTV ·\n주차관제 구축",
  heroLead: "커뮤니티 · 공용시설과 주차장에 필요한 출입 · 보안 장비를 공급 · 설치하고, 설치한 뒤 유지보수까지 맡습니다.",
  statement: {
    title: "시설을 운영해 본 회사가\n장비를 고릅니다.",
    body: "다짐은 커뮤니티 시설을 직접 운영하며 출입 · 예약 장비를 매일 다룹니다. 현장에서 실제로 쓰이는 기준으로 장비 구성과 설치 위치를 제안합니다.",
  },
  scope: [
    { title: "안면인식 단말기 · 출입통제", body: "출입문과 스피드 게이트에 안면인식 단말기를 달고, 이용자별 출입 권한을 설정합니다." },
    { title: "CCTV", body: "시설 동선과 사각지대를 확인해 카메라 위치를 정하고, 녹화 장비와 관제 화면을 구성합니다." },
    { title: "주차관제", body: "차량번호 인식 카메라와 차단기를 설치하고, 등록 차량 · 방문 차량 출입을 관리합니다." },
    { title: "유지보수", body: "설치한 장비를 정기 점검하고, 고장이 나면 수리 · 교체를 안내합니다." },
  ],
  process: [
    { title: "현장 조사", body: "출입 동선, 설치 위치, 전원 · 배선 조건을 직접 확인합니다." },
    { title: "구성 · 견적", body: "필요한 장비 구성과 설치 범위, 견적을 안내합니다." },
    { title: "설치 · 설정", body: "장비를 설치하고 출입 권한 · 녹화 · 차량 등록을 설정합니다." },
    { title: "유지보수", body: "정기 점검과 고장 대응으로 장비를 관리합니다." },
  ],
  hilink: "안면인식 출입 기록을 HILINK 회원 · 이용권 정보와 연결하면, 출입 권한을 관리자 화면에서 함께 관리할 수 있습니다.",
  engagement: ["장비 공급 · 설치", "설치 + HILINK 연동", "유지보수"],
  ctaTitle: "출입 · 보안 장비를\n새로 놓거나 바꾸시나요?",
  slides: businessDivisions.find((d) => d.key === "systems")?.slides ?? [],
  menuImage: { src: "/images/divisions/sys-gate-v3.webp", alt: "" },
};
