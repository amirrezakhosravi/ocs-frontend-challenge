"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Chevron } from "@/components/ui/chevron";
import { messages } from "@/i18n";

type SlideId = (typeof messages.home.hero.slides)[number]["id"];

const slideImages: Record<SlideId, string> = {
  customs: "/assets/images/hero-slides/customs-port.jpg",
  cars: "/assets/images/hero-mercedes-g-class.jpg",
  trucks: "/assets/images/hero-slides/trucks-mercedes.png",
  shipping: "/assets/images/hero-slides/international-shipping.jpg",
};

const slides = messages.home.hero.slides.map((content) => ({ ...content, image: slideImages[content.id] }));

const slideDuration = 5000;

export function HeroSlider() {
  // The Home reference displays the second variant first.
  const [active, setActive] = useState<SlideId>("cars");
  const [paused, setPaused] = useState(false);
  const slide = slides.find(({ id }) => id === active) ?? slides[0];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => {
      const currentIndex = slides.findIndex(({ id }) => id === current);
      return slides[(currentIndex + 1) % slides.length].id;
    }), slideDuration);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, id: SlideId) {
    const index = slides.findIndex((slideItem) => slideItem.id === id);
    const next = event.key === "ArrowLeft" ? (index + 1) % slides.length
      : event.key === "ArrowRight" ? (index - 1 + slides.length) % slides.length
      : event.key === "Home" ? 0
      : event.key === "End" ? slides.length - 1
      : -1;
    if (next === -1) return;
    event.preventDefault();
    setActive(slides[next].id);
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
        {slides.map((item) => (
          <Image
            className={`hero__slide-image${active === item.id ? " is-active" : ""}`}
            src={item.image}
            alt={active === item.id ? item.imageAlt : ""}
            aria-hidden={active !== item.id}
            fill
            sizes="(max-width: 700px) 100vw, 762px"
            quality={85}
            priority={item.id === "cars"}
            key={item.image}
          />
        ))}
      </div>
      <div className={`hero__copy${active === "cars" ? "" : " hero__copy--variant"}${active === "customs" ? " hero__copy--customs" : ""}`}>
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
          {slides.map(({ id, tab }) => (
            <button
              type="button"
              role="tab"
              id={`hero-tab-${id}`}
              aria-controls="hero-slide-panel"
              aria-selected={active === id}
              tabIndex={active === id ? 0 : -1}
              onClick={() => setActive(id)}
              onKeyDown={(event) => selectWithKeyboard(event, id)}
              className={active === id ? "is-active" : ""}
              key={id}
            ><span className="hero__tab-label">{tab}</span></button>
          ))}
        </div>
      </div>
    </div>
  );
}
