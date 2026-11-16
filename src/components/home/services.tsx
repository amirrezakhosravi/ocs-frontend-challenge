import Image from "next/image";

// Transparent Photo layers exported from the six Figma service cards at 1×.
const services = [
  {
    title: "خودروهای سواری",
    english: "Cars",
    photo: "service-photo-cars.png",
    alt: "خودروی آبی و سفید سواری",
    description: "خودروهای موجود و سفارش اختصاصی • گالری و فیلتر • مشخصات کامل • قیمت نهایی • رزرو و پیش‌پرداخت",
  },
  {
    title: "کشنده و کامیون",
    english: "Truck",
    photo: "service-photo-truck.png",
    alt: "دو کشنده سنگین مشکی و نقره‌ای",
    description: "کشنده‌های موجود و سفارشی • گالری و فیلتر • مشخصات فنی • ترخیص • ثبت سفارش • اسقاط",
  },
  {
    title: "حمل و نقل",
    english: "Shipping",
    photo: "service-photo-shipping.png",
    alt: "کشتی حمل کانتینر آبی",
    description: "شیپینگ کانتینری • ترانزیت زمینی • حمل ریلی • حمل داخلی ایران • درخواست چند قلم کالا",
  },
  {
    title: "واردات، صادرات و ترخیص",
    english: "Import/Export",
    photo: "service-photo-import-export.png",
    alt: "کانتینر آبی معلق از جرثقیل",
    description: "واردات و صادرات کالا • ترخیص مستقل • گمرکات سرزمین اصلی و مناطق آزاد • مسیر ترکیبی خدمات",
  },
  {
    title: "انبارداری و سردخانه گمرکی",
    english: "Storage",
    photo: "service-photo-storage.png",
    alt: "لیفتراک و کانتینر قرمز",
    description: "ارس • بازرگان • بندرعباس • محاسبه ظرفیت بر مبنای کامیون • برآورد متناسب با نوع کالا",
  },
  {
    title: "ثبت سفارش و امور ارزی",
    english: "Orders",
    photo: "service-photo-orders.png",
    alt: "دستی با اسکناس‌های ارزی",
    description: "ثبت سفارش متناسب با کالا • تأمین ارز • حواله • خدمات بانکی و پیگیری فرایند",
  },
] as const;

export function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="section-heading section-heading--center">
          <h2 id="services-title">خدمات ما</h2>
          <span className="gold-dash" aria-hidden="true" />
          <p>راهکارهای تخصصی برای بازرگانان، شرکت‌ها و صاحبان کالا؛ برآورد اولیه همان لحظه</p>
        </header>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.english}>
              <span className="service-card__english" dir="ltr" aria-hidden="true">{service.english}</span>
              <div className="service-card__art">
                <Image src={`/assets/images/${service.photo}`} alt={service.alt} fill sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1050px) 50vw, 411px" />
              </div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#consultation">
                  بررسی و ادامه روند درخواست
                  <Image src="/assets/icons/service-arrow-left.svg" width={16} height={16} alt="" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
