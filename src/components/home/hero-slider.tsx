"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Chevron } from "@/components/ui/chevron";
import { messages } from "@/i18n";

const slideImages = [
  "/assets/images/hero-slides/customs-port.jpg",
  "/assets/images/hero-mercedes-g-class.jpg",
  "/assets/images/hero-slides/trucks-mercedes.png",
  "/assets/images/hero-slides/international-shipping.jpg",
] as const;

const slides = messages.home.hero.slides.map((content, index) => ({ ...content, image: slideImages[index] }));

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
            <ul className="hero__tags" aria-label={messages.home.hero.servicesLabel(slide.tab)}>
              {slide.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <p className="hero__description">{slide.description}</p>
          </div>
          <a className="primary-button" href="#services">{messages.home.hero.viewServices} <Chevron /></a>
        </div>
        <div className="hero__tabs" role="tablist" aria-label={messages.home.hero.tabsLabel}>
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
