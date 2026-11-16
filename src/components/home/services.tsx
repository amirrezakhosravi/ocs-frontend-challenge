import Image from "next/image";
import { messages } from "@/i18n";

// Transparent Photo layers exported from the six Figma service cards at 1×.
const servicePhotos = [
  "service-photo-cars.png",
  "service-photo-truck.png",
  "service-photo-shipping.png",
  "service-photo-import-export.png",
  "service-photo-storage.png",
  "service-photo-orders.png",
] as const;

const services = messages.home.services.cards.map((content, index) => ({ ...content, photo: servicePhotos[index] }));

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
            <article className="service-card" key={service.english}>
              <span className="service-card__english" dir="ltr" aria-hidden="true">{service.english}</span>
              <div className="service-card__art">
                <Image src={`/assets/images/${service.photo}`} alt={service.alt} fill sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1050px) 50vw, 411px" />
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
