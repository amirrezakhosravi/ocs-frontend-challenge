import Image from "next/image";
import { messages } from "@/i18n";

export function ConsultationBanner() {
  return (
    <section className="consultation wrap" id="consultation" aria-labelledby="consultation-title">
      <svg className="consultation-clip-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="consultation-image-shape" clipPathUnits="objectBoundingBox">
            <path d="M.041812 0H.979094Q1 0 .999016 .04704L.980078 .95296Q.979094 1 .958188 1H.020906Q0 1 .000984 .95296L.019922 .04704Q.020906 0 .041812 0Z" />
          </clipPath>
          <clipPath id="consultation-panel-shape" clipPathUnits="objectBoundingBox">
            <path d="M.042895 0H.983914Q1 0 .998483 .056604L.974708 .943396Q.97319 1 .957105 1H.016086Q0 1 .001517 .943396L.025292 .056604Q.02681 0 .042895 0Z" />
          </clipPath>
        </defs>
      </svg>
      <Image
        src="/assets/images/consultation-handshake.webp"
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
