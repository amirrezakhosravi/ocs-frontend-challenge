import Image from "next/image";
import { BrandLogo } from "@/components/ui/brand-logo";
import { messages } from "@/i18n";

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <nav className="topbar wrap" aria-label={messages.layout.header.navigationLabel}>
        <svg className="topbar__edge" viewBox="0 0 20 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M20 64V0H14.693C7.102 0 1.419 6.9592 2.935 14.397L11.658 57.187C12.466 61.1518 15.954 64 20 64Z" fill="var(--palette-white)" />
        </svg>
        <div className="topbar__inner">
          <div className="topbar__actions">
            <a className="login-link" href="#contact">
              <Image src="/assets/icons/header-login-figma.svg" alt="" width={16} height={16} unoptimized />
              <span>{messages.layout.header.login}</span>
            </a>
            <a className="topbar__consult" href="#consultation">
              <Image src="/assets/icons/header-call-figma.svg" alt="" width={16} height={16} unoptimized />
              <span>{messages.layout.header.consultation}</span>
            </a>
          </div>
          <div className="topbar__brand-menu">
            <a className="topbar__home" href="#top">
              <Image src="/assets/icons/header-home-figma.svg" alt="" width={16} height={16} unoptimized />
              <span>{messages.layout.header.home}</span>
            </a>
            <BrandLogo />
          </div>
        </div>
        <svg className="topbar__edge" viewBox="0 0 20 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 0V64H5.31C12.9 64 18.58 57.0408 17.07 49.603L8.34 6.813C7.53 2.848 4.05 0 0 0Z" fill="var(--palette-white)" />
        </svg>
      </nav>
    </header>
  );
}
