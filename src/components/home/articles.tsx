import Image from "next/image";
import { messages } from "@/i18n";

type ArticleId = (typeof messages.home.articles.cards)[number]["id"];
type ArticleAsset = { image: string; imageClass?: string };

const articleAssets: Record<ArticleId, ArticleAsset> = {
  actros: { image: "article-mercedes-trucks.png", imageClass: "article-card__photo--trucks" },
  clearance: { image: "article-cargo-ship.jpg" },
  porsche: { image: "article-porsche.png" },
};

const articles = messages.home.articles.cards.map((content) => ({ ...content, ...articleAssets[content.id] }));

const iconRoot = "/assets/icons/articles";

export function Articles() {
  return (
    <section className="articles" id="articles" aria-labelledby="articles-title">
      <div className="wrap">
        <header className="articles__heading">
          <div className="article-controls" aria-label={messages.home.articles.navigationLabel}>
            <a className="article-controls__primary" href="#articles" aria-label={messages.home.articles.newerLabel}>
              <Image src={`${iconRoot}/I1-3722-293-21484.svg`} alt="" width={20} height={20} unoptimized />
            </a>
            <a href="#articles" aria-label={messages.home.articles.olderLabel}>
              <Image src={`${iconRoot}/I1-3723-293-22240.svg`} alt="" width={20} height={20} unoptimized />
            </a>
          </div>
          <div className="section-heading section-heading--right">
            <h2 id="articles-title">{messages.home.articles.title}</h2>
            <span className="gold-dash" aria-hidden="true" />
            <p>{messages.home.articles.description}</p>
          </div>
        </header>
        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.id}>
              <div className="article-card__image">
                <Image
                  className={article.imageClass ?? ""}
                  src={`/assets/images/${article.image}`}
                  alt={article.alt}
                  fill
                  sizes="(max-width: 700px) calc(100vw - 64px), 379px"
                  quality={85}
                />
                <span>{article.tag}</span>
              </div>
              <div className="article-card__body">
                <div className="article-card__copy">
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                </div>
                <a href="#articles" aria-label={messages.home.articles.readMoreLabel(article.title)}>
                  <Image
                    src={`${iconRoot}/I1-3726-3626-71607-763-1453-3626-71734-293-22726.svg`}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                  />
                </a>
              </div>
              <div className="article-card__date">
                <span className="article-card__date-pill">
                  <span>{messages.home.articles.date}</span>
                  <Image
                    src={`${iconRoot}/I1-3726-3626-71566-763-1500-763-1453-3624-71445-655-11746.svg`}
                    alt=""
                    width={12}
                    height={12}
                    unoptimized
                  />
                </span>
                <small>{messages.home.articles.author}</small>
              </div>
            </article>
          ))}
        </div>
        <a className="more-articles" href="#articles">
          <Image src={`${iconRoot}/I1-3730-293-23072.svg`} alt="" width={24} height={24} unoptimized />
          <span>{messages.home.articles.more}</span>
        </a>
      </div>
    </section>
  );
}
