"use client";

import { useState } from "react";
import Image from "next/image";
import { messages } from "@/i18n";

type Vehicle = {
  id: string;
  name: string;
  photo: string;
  originalPhoto?: string;
  logo: string;
  logoSize: 20 | 24;
  details: readonly string[];
  titleDir?: "ltr";
};

type VehicleAsset = Pick<Vehicle, "photo" | "originalPhoto" | "logo" | "logoSize" | "titleDir">;
type CarId = (typeof messages.home.priceBoard.cars)[number]["id"];
type TruckId = (typeof messages.home.priceBoard.trucks)[number]["id"];

const carAssets: Record<CarId, VehicleAsset> = {
  cross: { photo: "car-cross", logo: "car-cross", logoSize: 24 },
  mg5: { photo: "car-mg", logo: "car-mg", logoSize: 20 },
  camry: { photo: "car-camry", logo: "car-camry", logoSize: 20 },
  a250: { photo: "car-mercedes", logo: "car-mercedes", logoSize: 20 },
  outlander: { photo: "car-mitsubishi", originalPhoto: "/assets/images/price-original/9c7bc32253bb8d4e3ffb458145d5ee73f8e60ca5.webp", logo: "car-mitsubishi", logoSize: 20 },
};

const truckAssets: Record<TruckId, VehicleAsset> = {
  daf: { photo: "truck-daf", logo: "truck-daf", logoSize: 24, titleDir: "ltr" },
  volvo: { photo: "truck-volvo", logo: "truck-volvo", logoSize: 20, titleDir: "ltr" },
  renault: { photo: "truck-renault", logo: "truck-renault", logoSize: 20, titleDir: "ltr" },
  scania: { photo: "truck-scania", logo: "truck-scania", logoSize: 20, titleDir: "ltr" },
  man: { photo: "truck-man", originalPhoto: "/assets/images/price-original/5483fb1f08a926e6e68827a47af2314be795458f.webp", logo: "truck-man", logoSize: 20, titleDir: "ltr" },
};

const cars: readonly Vehicle[] = messages.home.priceBoard.cars.map((content) => ({ ...content, ...carAssets[content.id] }));
const trucks: readonly Vehicle[] = messages.home.priceBoard.trucks.map((content) => ({ ...content, ...truckAssets[content.id] }));

function VehicleCard({ vehicle, loopClone = false }: { vehicle: Vehicle; loopClone?: boolean }) {
  return (
    <article className={`vehicle-card${loopClone ? " vehicle-card--loop-clone" : ""}`} aria-hidden={loopClone || undefined} inert={loopClone || undefined}>
      <div className="vehicle-card__meta">
        <h3 dir={vehicle.titleDir}>{vehicle.name}</h3>
        <div className="vehicle-card__meta-line">
          <a className="vehicle-card__open" href="#consultation" aria-label={messages.home.priceBoard.requestInformation(vehicle.name)}>
            <Image src="/assets/icons/price-card-arrow.svg" width={12} height={12} alt="" aria-hidden="true" />
          </a>
          <p className="vehicle-card__price">
            <Image src="/assets/icons/price-currency-toman.svg" width={22} height={10} alt={messages.common.currencyUnit} />
            <b dir="ltr">{messages.home.priceBoard.price}</b>
          </p>
        </div>
      </div>
      <div className={`vehicle-card__photo${vehicle.originalPhoto ? ` vehicle-card__photo--exact vehicle-card__photo--${vehicle.photo}` : ""}`}>
        <Image src={vehicle.originalPhoto ?? `/assets/images/price-photo-${vehicle.photo}.png`} alt={vehicle.name} fill sizes="216px" quality={85} />
        <Image className="vehicle-card__logo" src={`/assets/icons/price-logo-${vehicle.logo}.svg`} alt="" aria-hidden="true" width={vehicle.logoSize} height={vehicle.logoSize} />
        <div className="vehicle-card__caption">
          {vehicle.details.map((detail) => <span key={detail}>{detail}</span>)}
        </div>
      </div>
    </article>
  );
}

function PromoCard({ kind }: { kind: "cars" | "trucks" }) {
  const isCar = kind === "cars";
  const type = isCar ? "car" : "truck";
  const content = isCar ? messages.home.priceBoard.promo.cars : messages.home.priceBoard.promo.trucks;
  return (
    <a href="#consultation" className={`price-promo price-promo--${type}`} aria-label={content.ariaLabel}>
      <span className="price-promo__surface" aria-hidden="true" />
      <strong>{content.title}</strong>
      <small>{content.subtitle}</small>
      <Image className="price-promo__word" src={`/assets/icons/price-promo-${isCar ? "cars" : "tractor"}-word.svg`} alt="" aria-hidden="true" width={isCar ? 110 : 150} height={35} />
      <Image className="price-promo__stripes" src={`/assets/icons/price-promo-${type}-stripes.svg`} alt="" aria-hidden="true" width={110} height={45} />
      <Image className="price-promo__image" src={`/assets/images/price-promo-${type}.png`} alt="" aria-hidden="true" width={isCar ? 164 : 194} height={isCar ? 123 : 129} />
    </a>
  );
}

function VehicleRow({ kind, items }: { kind: "cars" | "trucks"; items: readonly Vehicle[] }) {
  const [orderedItems, setOrderedItems] = useState(() => [...items]);
  const [isAnimating, setIsAnimating] = useState(false);
  const label = kind === "cars" ? messages.home.priceBoard.viewCarsLabel : messages.home.priceBoard.viewTrucksLabel;
  const enteringItem = orderedItems.at(-1);

  function moveVehicles() {
    if (isAnimating) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOrderedItems((current) => [current[current.length - 1], ...current.slice(0, -1)]);
      return;
    }

    setIsAnimating(true);
  }

  function finishMove(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;

    setOrderedItems((current) => [current[current.length - 1], ...current.slice(0, -1)]);
    setIsAnimating(false);
  }

  return (
    <div className="listing-row">
      <div className="vehicle-list">
        <div className={`vehicle-track${isAnimating ? " is-advancing" : ""}`} onTransitionEnd={finishMove}>
          {orderedItems.map((vehicle) => <VehicleCard vehicle={vehicle} key={vehicle.id} />)}
          {isAnimating && enteringItem ? <VehicleCard vehicle={enteringItem} loopClone key={`${enteringItem.id}-loop-clone`} /> : null}
        </div>
      </div>
      <PromoCard kind={kind} />
      <button className="listing-row__next" type="button" onClick={moveVehicles} disabled={isAnimating} aria-label={label}>
        <Image src="/assets/icons/price-list-arrow.svg" width={20} height={20} alt="" aria-hidden="true" />
      </button>
    </div>
  );
}

export function PriceBoard() {
  return (
    <section className="price-section wrap" id="cars-list" aria-labelledby="price-title">
      <div className="price-section__inner">
        <header className="section-heading section-heading--right">
          <h2 id="price-title">{messages.home.priceBoard.title}</h2>
          <span className="gold-dash" aria-hidden="true" />
          <p>{messages.home.priceBoard.description}</p>
        </header>
        <VehicleRow kind="cars" items={cars} />
        <a className="listing-link" href="#consultation"><Image src="/assets/icons/price-list-arrow.svg" width={24} height={24} alt="" aria-hidden="true" />{messages.home.priceBoard.carsLabel}</a>
        <VehicleRow kind="trucks" items={trucks} />
        <a className="listing-link" href="#consultation"><Image src="/assets/icons/price-list-arrow.svg" width={24} height={24} alt="" aria-hidden="true" />{messages.home.priceBoard.trucksLabel}</a>
      </div>
    </section>
  );
}
