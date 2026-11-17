import Image from "next/image";
import { messages } from "@/i18n";

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand-logo${footer ? " brand-logo--footer" : ""}`} href="#top" aria-label={messages.common.brandHomeLabel}>
      <Image
        className="brand-logo__image"
        src={footer ? "/assets/icons/osuli-wordmark-footer.png" : "/assets/icons/header-logo-figma.svg"}
        alt=""
        width={footer ? 150 : 93}
        height={footer ? 50 : 24}
        sizes={footer ? "150px" : "93px"}
        unoptimized={!footer}
      />
    </a>
  );
}
