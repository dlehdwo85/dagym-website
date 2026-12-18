import Link from "next/link";
import { company, isVerified, telHref } from "@/data/config";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { footerNav } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";

/** 문의 링크만 contact_click(footer) 을 남긴다 · 바깥 사이트(ODESTAY 등)는 새 탭 */
function TrackedLinkOrLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return href.startsWith("/contact") ? (
    <TrackedLink href={href} location="footer" className={className}>
      {children}
    </TrackedLink>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** 데스크톱 구분자 — 모바일에서는 항목마다 줄바꿈 */
function Sep() {
  return (
    <span aria-hidden className="mx-2 hidden text-white/25 sm:inline">
      |
    </span>
  );
}

/** 회사 법정정보는 data/config.ts › company 를 그대로 표시합니다. (TODO_VERIFY 값은 항목 자체를 숨김) */
export function Footer() {
  const ceo = isVerified(company.ceo) ? company.ceo : null;
  const businessNumber = isVerified(company.businessNumber) ? company.businessNumber : null;
  const address = isVerified(company.address) ? company.address : null;
  const phone = isVerified(company.phone) ? company.phone : null;
  const email = isVerified(company.email) ? company.email : null;
  const line = "flex flex-col sm:flex-row sm:flex-wrap sm:items-center";
  const contactLink = "whitespace-nowrap text-white/75 transition-colors hover:text-white hover:underline underline-offset-4";

  return (
    <footer className="bg-navy-deep text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        사이트 정보
      </h2>
      <div className="container-x">
        <div className="grid gap-14 border-b border-line-dark py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-white/75">
              다양한 시설을 운영하고,
              <br className="hidden sm:block" />HILINK · work-in 플랫폼으로 운영과 업무를 연결합니다.
            </p>
          </div>
          <nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {footerNav.map((g) => (
              <div key={g.title}>
                <p className="text-sm font-semibold text-white/50">{g.title}</p>
                <ul className="mt-5 space-y-3">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <TrackedLinkOrLink href={l.href} className="text-[0.9375rem] text-white/75 transition-colors hover:text-white">
                        {l.label}
                      </TrackedLinkOrLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-7 py-9 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <address className="space-y-2 text-[0.8125rem] not-italic leading-[1.7] text-white/55 sm:space-y-1">
            <p className={line}>
              <span className="font-semibold text-white/85">{company.nameKo}</span>
              {ceo && (
                <>
                  <Sep />
                  <span>대표: {ceo}</span>
                </>
              )}
              {businessNumber && (
                <>
                  <Sep />
                  <span>사업자등록번호: {businessNumber}</span>
                </>
              )}
            </p>
            {address && <p className="break-keep">주소: {address}</p>}
            {(phone || email) && (
              <p className={line}>
                {phone && (
                  <span>
                    대표전화:{" "}
                    <TrackedLink href={telHref(phone)} event="phone_click" location="footer" className={contactLink}>
                      {phone}
                    </TrackedLink>
                  </span>
                )}
                {phone && email && <Sep />}
                {email && (
                  <span>
                    이메일:{" "}
                    <TrackedLink href={`mailto:${email}`} event="email_click" location="footer" className={contactLink}>
                      {email}
                    </TrackedLink>
                  </span>
                )}
              </p>
            )}
          </address>
          <div className="flex shrink-0 flex-col gap-2 text-[0.8125rem] text-white/60 lg:items-end">
            <p className="flex items-center">
              <Link href="/privacy" className="font-semibold text-white/80 transition-colors hover:text-white">
                개인정보처리방침
              </Link>
              <span aria-hidden className="mx-2 text-white/25">
                |
              </span>
              <Link href="/terms" className="text-white/70 transition-colors hover:text-white">
                이용약관
              </Link>
            </p>
            <p>사이트의 일부 시설 이미지는 AI 도움을 받아 제작한 예시 이미지입니다.</p>
            <p>
              © {new Date().getFullYear()} {company.nameKo}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
