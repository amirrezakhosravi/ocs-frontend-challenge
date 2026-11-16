import Image from "next/image";
import { messages } from "@/i18n";

export function ConsultationBanner() {
  return (
    <section className="consultation wrap" id="consultation" aria-labelledby="consultation-title">
      <Image
        src="/assets/images/consultation-handshake.png"
        alt={messages.home.consultation.imageAlt}
        width={2720}
        height={1520}
        sizes="(max-width: 700px) calc(100vw - 32px), 574px"
        quality={85}
      />
      <div className="consultation__panel">
        <h2 id="consultation-title">{messages.home.consultation.title}</h2>
        <p>{messages.home.consultation.description}</p>
        <a href="#contact">
          <Image src="/assets/icons/consultation-arrow-left.svg" alt="" width={24} height={24} unoptimized />
          <span>{messages.home.consultation.action}</span>
        </a>
      </div>
    </section>
  );
}
