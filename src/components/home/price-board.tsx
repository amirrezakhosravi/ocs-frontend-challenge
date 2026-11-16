import Image from "next/image";

type Vehicle = {
  name: string;
  photo: string;
  originalPhoto?: string;
  logo: string;
  logoSize: 20 | 24;
  details: readonly string[];
  titleDir?: "ltr";
};

const cars: readonly Vehicle[] = [
  { name: "تویوتا کراس", photo: "car-cross", logo: "car-cross", logoSize: 24, details: ["۲۰۲۶", "برقی", "2.0 لیتر توربو", "اتومات"] },
  { name: "ام جی ۵", photo: "car-mg", logo: "car-mg", logoSize: 20, details: ["۲۰۲۶", "برقی", "2.0 لیتر توربو", "اتومات"] },
  { name: "تویوتا کمری LE", photo: "car-camry", logo: "car-camry", logoSize: 20, details: ["۲۰۲۶", "برقی", "2.0 لیتر توربو", "اتومات"] },
  { name: "A250", photo: "car-mercedes", logo: "car-mercedes", logoSize: 20, details: ["۲۰۲۶", "برقی", "2.0 لیتر توربو", "اتومات"] },
  { name: "اوتلندر اچ‌لاین تیپ دو", photo: "car-mitsubishi", originalPhoto: "/assets/images/price-original/9c7bc32253bb8d4e3ffb458145d5ee73f8e60ca5.png", logo: "car-mitsubishi", logoSize: 20, details: ["۲۰۲۶", "برقی", "2.0 لیتر توربو", "اتومات"] },
];

const trucks: readonly Vehicle[] = [
  { name: "DAF XF ۴۸۰", photo: "truck-daf", logo: "truck-daf", logoSize: 24, details: ["۲۰۲۶", "فول کالر", "فول آپشن"], titleDir: "ltr" },
  { name: "Volvo FH ۵۰۰", photo: "truck-volvo", logo: "truck-volvo", logoSize: 20, details: ["۲۰۲۶", "فول کالر", "فول آپشن"], titleDir: "ltr" },
  { name: "Renault T ۵۲۰", photo: "truck-renault", logo: "truck-renault", logoSize: 20, details: ["۲۰۲۶", "فول کالر", "فول آپشن"], titleDir: "ltr" },
  { name: "Scania R ۴۵۰", photo: "truck-scania", logo: "truck-scania", logoSize: 20, details: ["۲۰۲۶", "فول کالر", "فول آپشن"], titleDir: "ltr" },
  { name: "MAN TGX ۵۱۰", photo: "truck-man", originalPhoto: "/assets/images/price-original/5483fb1f08a926e6e68827a47af2314be795458f.png", logo: "truck-man", logoSize: 20, details: ["۲۰۲۶", "فول کالر", "فول آپشن"], titleDir: "ltr" },
];

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-card__meta">
        <h3 dir={vehicle.titleDir}>{vehicle.name}</h3>
        <div className="vehicle-card__meta-line">
          <a className="vehicle-card__open" href="#consultation" aria-label={`درخواست اطلاعات ${vehicle.name}`}>
            <Image src="/assets/icons/price-card-arrow.svg" width={12} height={12} alt="" aria-hidden="true" />
          </a>
          <p className="vehicle-card__price">
            <Image src="/assets/icons/price-currency-toman.svg" width={22} height={10} alt="تومان" />
            <b dir="ltr">9,۵00٬۰۰۰٬۰۰۰</b>
          </p>
        </div>
      </div>
      <div className={`vehicle-card__photo${vehicle.originalPhoto ? ` vehicle-card__photo--exact vehicle-card__photo--${vehicle.photo}` : ""}`}>
        <Image src={vehicle.originalPhoto ?? `/assets/images/price-photo-${vehicle.photo}.png`} alt={vehicle.name} fill sizes="216px" unoptimized />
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
  return (
    <a href="#consultation" className={`price-promo price-promo--${type}`} aria-label={isCar ? "درخواست قیمت روز خودرو" : "درخواست قیمت کشنده‌ها"}>
      <span className="price-promo__surface" aria-hidden="true" />
      <strong>{isCar ? "قیمت روز خودرو" : "کشنده‌ها"}</strong>
      <small>{isCar ? "موجود، مدل روز" : "وارداتی، مدل روز"}</small>
      <Image className="price-promo__word" src={`/assets/icons/price-promo-${isCar ? "cars" : "tractor"}-word.svg`} alt="" aria-hidden="true" width={isCar ? 110 : 150} height={35} />
      <Image className="price-promo__stripes" src={`/assets/icons/price-promo-${type}-stripes.svg`} alt="" aria-hidden="true" width={110} height={45} />
      <Image className="price-promo__image" src={`/assets/images/price-promo-${type}.png`} alt="" aria-hidden="true" width={isCar ? 164 : 194} height={isCar ? 123 : 129} unoptimized />
    </a>
  );
}

function VehicleRow({ kind, items }: { kind: "cars" | "trucks"; items: readonly Vehicle[] }) {
  return (
    <div className="listing-row">
      <div className="vehicle-list">
        {items.map((vehicle) => <VehicleCard vehicle={vehicle} key={vehicle.photo} />)}
      </div>
      <PromoCard kind={kind} />
      <a className="listing-row__next" href="#consultation" aria-label={kind === "cars" ? "مشاهدهٔ خودروها" : "مشاهدهٔ کشنده‌ها"}>
        <Image src="/assets/icons/price-list-arrow.svg" width={20} height={20} alt="" aria-hidden="true" />
      </a>
    </div>
  );
}

export function PriceBoard() {
  return (
    <section className="price-section wrap" id="cars-list" aria-labelledby="price-title">
      <div className="price-section__inner">
        <header className="section-heading section-heading--right">
          <h2 id="price-title">قیمت روز</h2>
          <span className="gold-dash" aria-hidden="true" />
          <p>خودروهای موجود به دلار و کشنده‌های وارداتی به یورو، هر دو با معادل تومانی</p>
        </header>
        <VehicleRow kind="cars" items={cars} />
        <a className="listing-link" href="#consultation"><Image src="/assets/icons/price-list-arrow.svg" width={24} height={24} alt="" aria-hidden="true" />خودرو‌ها</a>
        <VehicleRow kind="trucks" items={trucks} />
        <a className="listing-link" href="#consultation"><Image src="/assets/icons/price-list-arrow.svg" width={24} height={24} alt="" aria-hidden="true" />کشنده‌ها</a>
      </div>
    </section>
  );
}
