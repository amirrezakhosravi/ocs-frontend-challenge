"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { messages } from "@/i18n";

type Shortcut = (typeof messages.home.hero.shortcuts)[number];
type ShortcutId = Shortcut["id"];
type Motion = "next" | "previous" | null;

const storyImages: Record<ShortcutId, string> = {
  cars: "shortcut-car-import.webp",
  trucks: "shortcut-truck-transport.jpg",
  inspection: "shortcut-inspection.jpg",
  loading: "shortcut-loading.jpg",
  chinaShipping: "shortcut-china-shipping.jpg",
  transit: "shortcut-transit.jpg",
  warehouse: "shortcut-warehouse.jpg",
  currency: "shortcut-product-sourcing.jpg",
  customs: "shortcut-customs-clearance.jpg",
};

function Story({ shortcut, clone = false }: { shortcut: Shortcut; clone?: boolean }) {
  return (
    <a
      href="#services"
      className={`shortcut${clone ? " shortcut--loop-clone" : ""}`}
      aria-hidden={clone || undefined}
      inert={clone || undefined}
    >
      <span className="shortcut__image">
        <Image
          src={`/assets/images/${storyImages[shortcut.id]}`}
          alt=""
          fill
          sizes="(max-width: 700px) 144px, 160px"
          quality={85}
        />
      </span>
      <span>{shortcut.label}</span>
    </a>
  );
}

export function HeroStories() {
  const [orderedStories, setOrderedStories] = useState<Shortcut[]>(() => [...messages.home.hero.shortcuts]);
  const [motion, setMotion] = useState<Motion>(null);
  const [paused, setPaused] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    if (motion || paused) return;
    if (!window.matchMedia("(max-width: 850px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => setMotion("next"), 4000);
    return () => window.clearTimeout(timer);
  }, [motion, paused, orderedStories]);

  function finishMove(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform" || !motion) return;

    setOrderedStories((current) => motion === "next"
      ? [...current.slice(1), current[0]]
      : [current[current.length - 1], ...current.slice(0, -1)]);
    setMotion(null);
  }

  function startSwipe(event: PointerEvent<HTMLElement>) {
    pointerStart.current = event.clientX;
    swiped.current = false;
    setPaused(true);
  }

  function endSwipe(event: PointerEvent<HTMLElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    setPaused(false);
    if (start === null || motion) return;

    const distance = event.clientX - start;
    if (Math.abs(distance) < 32) return;
    swiped.current = true;
    const direction = distance > 0 ? "next" : "previous";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOrderedStories((current) => direction === "next"
        ? [...current.slice(1), current[0]]
        : [current[current.length - 1], ...current.slice(0, -1)]);
      return;
    }
    setMotion(direction);
  }

  return (
    <nav
      className="shortcut-nav"
      aria-label={messages.home.hero.shortcutNavigationLabel}
      onPointerDown={startSwipe}
      onPointerUp={endSwipe}
      onPointerCancel={() => { pointerStart.current = null; setPaused(false); }}
      onClickCapture={(event) => {
        if (!swiped.current) return;
        event.preventDefault();
        swiped.current = false;
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className={`shortcut-nav__track${motion ? ` is-${motion}` : ""}`} onTransitionEnd={finishMove}>
        {orderedStories.map((shortcut) => <Story shortcut={shortcut} key={shortcut.id} />)}
        {motion === "next" ? <Story shortcut={orderedStories[0]} clone key={`${orderedStories[0].id}-next-clone`} /> : null}
        {motion === "previous" ? <Story shortcut={orderedStories[orderedStories.length - 1]} clone key={`${orderedStories[orderedStories.length - 1].id}-previous-clone`} /> : null}
      </div>
    </nav>
  );
}
