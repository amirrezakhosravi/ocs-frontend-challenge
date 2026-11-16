import Image from "next/image";
import { HeroSlider } from "@/components/home/hero-slider";

const stories = [
  ["خودروهای سواری", "shortcut-car-import.png"],
  ["کشنده", "shortcut-truck-transport.jpg"],
  ["بازرسی مبدا", "shortcut-inspection.jpg"],
  ["بارگیری", "shortcut-loading.jpg"],
  ["حمل از چین", "shortcut-china-shipping.jpg"],
  ["ترانزیت", "shortcut-transit.jpg"],
  ["انبار", "shortcut-warehouse.jpg"],
  ["تامین ارز", "shortcut-product-sourcing.jpg"],
  ["ترخیص کالا", "shortcut-customs-clearance.jpg"],
] as const;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <svg className="story-clip-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="story-photo-shape" clipPathUnits="objectBoundingBox">
            <path d="M0 6.00054C0 2.4508 3.06491 -0.322904 6.59702 0.0303078L74.597 6.83031C77.6642 7.13703 80 9.71802 80 12.8005V80.7407C80 84.2904 76.9351 87.0641 73.403 86.7109L5.40298 79.9109C2.33577 79.6042 0 77.0232 0 73.9407V6.00054Z" transform="scale(0.0125 0.01149425287)" />
          </clipPath>
          <clipPath id="hero-slider-image-shape" clipPathUnits="objectBoundingBox">
            <path d="M0 .031746429C0 .013821687 .009814062 -.000548462 .021670168 .00001611L.979653361 .045634325C.990992647 .046174405 1 .060221032 1 .077364683V.967238095C1 .984771825 .9905948 .998984127 .978991597 .998984127H.021008403C.009405817 .998984127 0 .984771825 0 .967238095V.031746429Z" />
          </clipPath>
        </defs>
      </svg>
      <nav className="shortcut-nav" aria-label="دسترسی سریع به خدمات">
        {stories.map(([label, image]) => (
          <a href="#services" className="shortcut" key={label}>
            <span className="shortcut__image">
              <Image src={`/assets/images/${image}`} alt="" fill sizes="80px" unoptimized />
            </span>
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <HeroSlider />
    </section>
  );
}
