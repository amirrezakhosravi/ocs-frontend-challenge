import Image from "next/image";

const articles = [
  {
    tag: "کشنده و کامیون",
    image: "article-mercedes-trucks.png",
    alt: "دو کشنده مرسدس بنز در کنار کانتینرهای باربری",
    title: "راهنمای واردات کشنده مرسدس بنز آکتروس",
    summary: "با شرایط واردات کشنده‌های مرسدس بنز آکتروس، الزامات قانونی، مدارک موردنیاز و مراحل ترخیص آشنا شوید تا مسیر ورود این خودروهای سنگین را بهتر بشناسید.",
    imageClass: "article-card__photo--trucks",
  },
  {
    tag: "مراحل ترخیص کالا",
    image: "article-cargo-ship.jpg",
    alt: "کشتی باربری در حال حرکت در دریا",
    title: "آشنایی با مراحل ترخیص کالا",
    summary: "ترخیص اصولی کالا نیازمند شناخت مقررات گمرکی و تهیه اسناد موردنیاز است. با مراحل ترخیص آشنا شوید و موانع احتمالی را کاهش دهید.",
  },
  {
    tag: "خودروهای لوکس",
    image: "article-porsche.png",
    alt: "خودروی اسپرت قرمز در جاده کوهستانی",
    title: "خودروهای لوکس پورشه در بازار",
    summary: "با جدیدترین مدل‌های پورشه، طراحی منحصربه‌فرد، فناوری‌های پیشرفته و مشخصات فنی این خودروهای لوکس آشنا شوید و نگاهی به ویژگی‌های متمایز آن‌ها داشته باشید.",
  },
];

const iconRoot = "/assets/icons/articles";

export function Articles() {
  return (
    <section className="articles" id="articles" aria-labelledby="articles-title">
      <div className="wrap">
        <header className="articles__heading">
          <div className="article-controls" aria-label="پیمایش مقالات">
            <a className="article-controls__primary" href="#articles" aria-label="مقالات جدیدتر">
              <img src={`${iconRoot}/I1-3722-293-21484.svg`} alt="" width="20" height="20" />
            </a>
            <a href="#articles" aria-label="مقالات قدیمی‌تر">
              <img src={`${iconRoot}/I1-3723-293-22240.svg`} alt="" width="20" height="20" />
            </a>
          </div>
          <div className="section-heading section-heading--right">
            <h2 id="articles-title">وبلاگ و مقالات</h2>
            <span className="gold-dash" aria-hidden="true" />
            <p>راهکارهای تخصصی برای بازرگانان، شرکت‌ها و صاحبان کالا؛ برآورد اولیه همان لحظه</p>
          </div>
        </header>
        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.title}>
              <div className="article-card__image">
                <Image
                  className={article.imageClass ?? ""}
                  src={`/assets/images/${article.image}`}
                  alt={article.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 700px) calc(100vw - 64px), 379px"
                />
                <span>{article.tag}</span>
              </div>
              <div className="article-card__body">
                <div className="article-card__copy">
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                </div>
                <a href="#articles" aria-label={`ادامه مطلب: ${article.title}`}>
                  <img
                    src={`${iconRoot}/I1-3726-3626-71607-763-1453-3626-71734-293-22726.svg`}
                    alt=""
                    width="20"
                    height="20"
                  />
                </a>
              </div>
              <div className="article-card__date">
                <span className="article-card__date-pill">
                  <span>۱۴۰۵/۰۷/۳۱</span>
                  <img
                    src={`${iconRoot}/I1-3726-3626-71566-763-1500-763-1453-3624-71445-655-11746.svg`}
                    alt=""
                    width="12"
                    height="12"
                  />
                </span>
                <small>محمد پوراسکندر</small>
              </div>
            </article>
          ))}
        </div>
        <a className="more-articles" href="#articles">
          <img src={`${iconRoot}/I1-3730-293-23072.svg`} alt="" width="24" height="24" />
          <span>موارد بیشتر</span>
        </a>
      </div>
    </section>
  );
}
