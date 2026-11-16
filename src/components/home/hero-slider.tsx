"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Chevron } from "@/components/ui/chevron";

const slides = [
  {
    tab: "امور گمرکی",
    image: "/assets/images/hero-slides/customs-port.jpg",
    imageAlt: "کانتینرهای حمل کالا و جرثقیل‌های بندر در غروب",
    eyebrow: "انجام کلیه امور گمرکی",
    title: "بازرگانی اصولی شجاعی",
    tags: ["حمل", "ترخیص", "انبارداری", "ثبت سفارش"],
    description: "هر قدم با یک کارشناس هماهنگ‌کننده و برآورد آنلاین همان لحظه",
  },
  {
    tab: "خودرو",
    image: "/assets/images/hero-mercedes-g-class.jpg",
    imageAlt: "خودروی مرسدس بنز کلاس G در فضای صخره‌ای",
    eyebrow: "خودروهای صفر و کارکرده موجود",
    title: "قیمت روز به دلار،\nپلاک ارس و ماکو",
    tags: ["خرید", "سفارش خاص", "حمل و نقل", "ترانزیت"],
    description: "خرید از موجودی یا سفارش خودروی خاص از دبی؛ پیش‌فاکتور، قرارداد، ترخیص و تحویل",
  },
  {
    tab: "کشنده",
    image: "/assets/images/hero-slides/trucks-mercedes.png",
    imageAlt: "دو کشنده سفید مرسدس بنز در جاده",
    eyebrow: "کشنده‌های وارداتی از اروپا و ترکیه",
    title: "ثبت سفارش یا اسقاط، ترخیص و پلاک",
    tags: ["خرید", "سفارش خاص", "حمل و نقل", "ترانزیت"],
    description: "کشنده‌های موجود با وضعیت گمرکی و قیمت یورو، یا سفارش کشنده خاص با مشخصات دلخواه",
  },
  {
    tab: "حمل بین‌الملل",
    image: "/assets/images/hero-slides/international-shipping.jpg",
    imageAlt: "هواپیمای باربری و تجهیزات حمل و نقل بین‌المللی",
    eyebrow: "حمل دریایی، زمینی و ریلی بار کامل",
    title: "از چین، ترکیه و\nاروپا تا گمرک مقصد",
    tags: ["بین المللی", "داخلی", "دریایی", "ریلی"],
    description: "محاسبه خودکار تعداد کانتینر یا تریلی بر اساس وزن و حجم، همراه بیمه و اسناد حمل",
  },
] as const;

const slideDuration = 5000;

export function HeroSlider() {
  // The Home reference displays the second variant first.
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const slide = slides[active];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % slides.length), slideDuration);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowLeft" ? (index + 1) % slides.length
      : event.key === "ArrowRight" ? (index - 1 + slides.length) % slides.length
      : event.key === "Home" ? 0
      : event.key === "End" ? slides.length - 1
      : -1;
    if (next === -1) return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  }

  return (
    <div
      className="hero__inner wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      data-paused={paused}
    >
      <div className="hero__visual" aria-live="off">
        {slides.map((item, index) => (
          <Image
            className={`hero__slide-image${active === index ? " is-active" : ""}`}
            src={item.image}
            alt={active === index ? item.imageAlt : ""}
            aria-hidden={active !== index}
            fill
            sizes="(max-width: 700px) 100vw, 762px"
            priority={index === 1}
            unoptimized
            key={item.image}
          />
        ))}
      </div>
      <div className={`hero__copy${active === 1 ? "" : " hero__copy--variant"}${active === 0 ? " hero__copy--customs" : ""}`}>
        <div className="hero__content hero__content--animated" id="hero-slide-panel" role="tabpanel" aria-labelledby={`hero-tab-${active}`} key={active}>
          <div className="hero__heading">
            <p className="eyebrow">{slide.eyebrow}</p>
            <span className="hero__scribble" aria-hidden="true" />
            <h1 id="hero-title">{slide.title}</h1>
          </div>
          <div className="hero__details">
            <ul className="hero__tags" aria-label={`خدمات ${slide.tab}`}>
              {slide.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <p className="hero__description">{slide.description}</p>
          </div>
          <a className="primary-button" href="#services">مشاهده خدمات <Chevron /></a>
        </div>
        <div className="hero__tabs" role="tablist" aria-label="دسته‌بندی خدمات">
          {slides.map(({ tab }, index) => (
            <button
              type="button"
              role="tab"
              id={`hero-tab-${index}`}
              aria-controls="hero-slide-panel"
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => selectWithKeyboard(event, index)}
              className={active === index ? "is-active" : ""}
              key={tab}
            ><span className="hero__tab-label">{tab}</span></button>
          ))}
        </div>
      </div>
    </div>
  );
}
