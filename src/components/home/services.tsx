import Image from "next/image";
import { messages } from "@/i18n";

// Transparent Photo layers exported from the six Figma service cards at 1×.
type ServiceId = (typeof messages.home.services.cards)[number]["id"];

const servicePhotos: Record<ServiceId, string> = {
  cars: "service-photo-cars.png",
  trucks: "service-photo-truck.png",
  shipping: "service-photo-shipping.png",
  trade: "service-photo-import-export.png",
  storage: "service-photo-storage.png",
  orders: "service-photo-orders.png",
};

const services = messages.home.services.cards.map((content) => ({ ...content, photo: servicePhotos[content.id] }));

export function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="section-heading section-heading--center">
          <h2 id="services-title">{messages.home.services.title}</h2>
          <span className="gold-dash" aria-hidden="true" />
          <p>{messages.home.services.description}</p>
        </header>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.id}>
              <span className="service-card__english" dir="ltr" aria-hidden="true">{service.english}</span>
              <div className="service-card__art">
                <Image src={`/assets/images/${service.photo}`} alt={service.alt} fill sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1050px) 50vw, 411px" quality={85} />
              </div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#consultation">
                  {messages.home.services.action}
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
