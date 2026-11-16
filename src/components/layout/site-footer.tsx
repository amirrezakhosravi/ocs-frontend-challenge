import Image from "next/image";

const footerAsset = "/assets/icons/footer/";

const footerLinks = [
  ["صفحه اصلی", "#top"],
  ["خودرو‌های سواری", "#services"],
  ["کشنده و کامیون", "#services"],
  ["حمل و نقل", "#services"],
  ["واردات، صادرات و ترخیص", "#services"],
  ["انبارداری و سردخانه گمرکی", "#services"],
  ["ثبت سفارش و امور ارزی", "#services"],
] as const;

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
              <h2>عضویت در خبرنامه</h2>
              <span className="gold-dash" aria-hidden="true" />
            </div>
            <div className="newsletter__fields">
              <button type="submit" aria-label="ارسال ایمیل">
                <FooterIcon file="I1-3744-2176-22585-293-21548.svg" />
              </button>
              <label className="newsletter__input-wrap" htmlFor="newsletter-email">
                <span className="visually-hidden">ایمیل خود را وارد کنید</span>
                <input id="newsletter-email" name="email" type="email" placeholder="ایمیل خود را وارد کنید" required />
                <FooterIcon file="I1-3744-2176-22589.svg" />
              </label>
            </div>
          </form>
          <div className="footer-brand">
            <a href="#top" className="footer-brand__logo" aria-label="اصولی کاستومز سرویسز، صفحه اصلی">
              <Image src={`${footerAsset}I1-3744-2176-22591.svg`} width={151} height={40} alt="" loading="eager" unoptimized />
            </a>
            <div className="footer-brand__copy">
              <h2>شرکت بازرگانی اصولی شجاعی</h2>
              <p>واردات و صادرات کالا • ترخیص مستقل • گمرکات سرزمین اصلی و مناطق آزاد • مسیر ترکیبی خدمات</p>
            </div>
          </div>
        </div>
        <nav className="footer-nav" aria-label="پیوندهای خدمات">
          <div className="footer-nav__links">
            {footerLinks.map(([label, href], index) => (
              <a href={href} key={label}>
                {index === 0 && <FooterIcon file="I1-3744-2176-22607.svg" />}
                {label}
              </a>
            ))}
          </div>
        </nav>
        <div className="footer-contact-row">
          <div className="social-links" aria-label="شبکه‌های اجتماعی">
            <a href="https://instagram.com" aria-label="اینستاگرام"><FooterIcon file="I1-3744-2176-22610-293-22322.svg" /></a>
            <a href="https://wa.me/98214454567" aria-label="واتس‌اپ"><FooterIcon file="I1-3744-2176-22611-293-22322.svg" /></a>
            <a href="https://t.me" aria-label="تلگرام"><FooterIcon file="I1-3744-2176-22612-293-22322.svg" /></a>
          </div>
          <div className="contact-details">
            <p className="contact-details__address">
              <span className="contact-details__value"><FooterIcon file="I1-3744-2176-22616.svg" />تهران • جردن • ناهید غربی • گروه اسولی</span>
              <small>آدرس</small>
            </p>
            <Image className="contact-details__divider" src={`${footerAsset}contact-divider.svg`} width={6} height={28} alt="" aria-hidden="true" unoptimized />
            <a className="contact-details__phone" href="tel:+98214454567">
              <span className="contact-details__value"><FooterIcon file="I1-3744-2176-22622.svg" />۰۲۱- ۴۴۵ ۴۵۶۷</span>
              <small>تلفن تماس</small>
            </a>
            <Image className="contact-details__divider" src={`${footerAsset}contact-divider.svg`} width={6} height={28} alt="" aria-hidden="true" unoptimized />
            <a className="contact-details__email" href="mailto:info@osoulicustoms.com">
              <span className="contact-details__value"><FooterIcon file="I1-3744-2176-22628.svg" />info@osoulicustoms.com</span>
              <small>پست الکترونیک</small>
            </a>
          </div>
        </div>
        <Image className="footer-watermark" src={`${footerAsset}I1-3744-2203-22857.svg`} width={1280} height={78} alt="" loading="eager" unoptimized />
        <div className="footer-bottom">
          <p dir="rtl">© ۲۰۲۶ - تمامی حقوق برای شرکت بازرگانی اصولی شجاعی محفوظ است.</p>
          <p><span>همراه شما در مسیر تجارت جهانی</span><span className="gold-dash" aria-hidden="true" /></p>
        </div>
      </div>
    </footer>
  );
}
