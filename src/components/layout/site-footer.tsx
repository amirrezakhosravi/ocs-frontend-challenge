import Image from "next/image";
import { messages } from "@/i18n";

const footerAsset = "/assets/icons/footer/";

type FooterLinkId = (typeof messages.layout.footer.links)[number]["id"];

const footerLinkTargets: Record<FooterLinkId, string> = {
  home: "#top",
  cars: "#services",
  trucks: "#services",
  shipping: "#services",
  trade: "#services",
  storage: "#services",
  orders: "#services",
};

function FooterIcon({ file, alt = "" }: { file: string; alt?: string }) {
  return <Image src={`${footerAsset}${file}`} width={20} height={20} alt={alt} loading="eager" unoptimized />;
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner wrap">
        <div className="footer-top">
          <form className="newsletter" action="mailto:info@osoulicustoms.com" method="get" encType="text/plain">
            <div className="newsletter__title">
              <h2>{messages.layout.footer.newsletter.title}</h2>
              <span className="gold-dash" aria-hidden="true" />
            </div>
            <div className="newsletter__fields">
              <button type="submit" aria-label={messages.layout.footer.newsletter.submitLabel}>
                <FooterIcon file="I1-3744-2176-22585-293-21548.svg" />
              </button>
              <label className="newsletter__input-wrap" htmlFor="newsletter-email">
                <span className="visually-hidden">{messages.layout.footer.newsletter.emailLabel}</span>
                <input id="newsletter-email" name="email" type="email" placeholder={messages.layout.footer.newsletter.emailLabel} required />
                <FooterIcon file="I1-3744-2176-22589.svg" />
              </label>
            </div>
          </form>
          <div className="footer-brand">
            <a href="#top" className="footer-brand__logo" aria-label={messages.common.brandHomeLabel}>
              <Image src={`${footerAsset}I1-3744-2176-22591.svg`} width={151} height={40} alt="" loading="eager" unoptimized />
            </a>
            <div className="footer-brand__copy">
              <h2>{messages.layout.footer.company.title}</h2>
              <p>{messages.layout.footer.company.description}</p>
            </div>
          </div>
        </div>
        <nav className="footer-nav" aria-label={messages.layout.footer.navigationLabel}>
          <div className="footer-nav__links">
            {messages.layout.footer.links.map(({ id, label }) => (
              <a href={footerLinkTargets[id]} key={id}>
                {id === "home" && <FooterIcon file="I1-3744-2176-22607.svg" />}
                {label}
              </a>
            ))}
          </div>
        </nav>
        <div className="footer-contact-row">
          <div className="social-links" aria-label={messages.layout.footer.socialLabel}>
            <a href="https://instagram.com" aria-label={messages.layout.footer.socialNetworks.instagram}><FooterIcon file="I1-3744-2176-22610-293-22322.svg" /></a>
            <a href="https://wa.me/98214454567" aria-label={messages.layout.footer.socialNetworks.whatsapp}><FooterIcon file="I1-3744-2176-22611-293-22322.svg" /></a>
            <a href="https://t.me" aria-label={messages.layout.footer.socialNetworks.telegram}><FooterIcon file="I1-3744-2176-22612-293-22322.svg" /></a>
          </div>
          <div className="contact-details">
            <p className="contact-details__address">
              <span className="contact-details__value"><FooterIcon file="I1-3744-2176-22616.svg" />{messages.layout.footer.contact.address}</span>
              <small>{messages.layout.footer.contact.addressLabel}</small>
            </p>
            <Image className="contact-details__divider" src={`${footerAsset}contact-divider.svg`} width={6} height={28} alt="" aria-hidden="true" unoptimized />
            <a className="contact-details__phone" href="tel:+98214454567">
              <span className="contact-details__value"><FooterIcon file="I1-3744-2176-22622.svg" />{messages.layout.footer.contact.phone}</span>
              <small>{messages.layout.footer.contact.phoneLabel}</small>
            </a>
            <Image className="contact-details__divider" src={`${footerAsset}contact-divider.svg`} width={6} height={28} alt="" aria-hidden="true" unoptimized />
            <a className="contact-details__email" href="mailto:info@osoulicustoms.com">
              <span className="contact-details__value"><FooterIcon file="I1-3744-2176-22628.svg" />{messages.layout.footer.contact.email}</span>
              <small>{messages.layout.footer.contact.emailLabel}</small>
            </a>
          </div>
        </div>
        <Image className="footer-watermark" src={`${footerAsset}I1-3744-2203-22857.svg`} width={1280} height={78} alt="" loading="eager" unoptimized />
        <div className="footer-bottom">
          <p dir="rtl">{messages.layout.footer.copyright}</p>
          <p><span>{messages.layout.footer.tagline}</span><span className="gold-dash" aria-hidden="true" /></p>
        </div>
      </div>
    </footer>
  );
}
