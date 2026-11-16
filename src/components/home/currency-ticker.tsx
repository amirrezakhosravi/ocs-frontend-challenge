type ExchangeRate = {
  currency: string;
  rate: string;
  width: number;
};

const rates: ExchangeRate[] = [
  { currency: "لیر سوریه", rate: "۲٬۲۴۳", width: 152 },
  { currency: "دینار عراق", rate: "۱۷۵", width: 138 },
  { currency: "روپیه پاکستان", rate: "۹۶۴", width: 162 },
  { currency: "روپیه هند", rate: "۲٬۸۵۶", width: 155 },
  { currency: "دلار سنگاپور", rate: "۲۱۳٬۰۰۰", width: 172 },
  { currency: "دلار نیوزلند", rate: "۱۵۴٬۹۰۰", width: 168 },
  { currency: "دلار استرالیا", rate: "۱۹۱٬۵۰۰", width: 162 },
  { currency: "دلار کانادا", rate: "۱۹۴٬۴۰۰", width: 160 },
  { currency: "ین ژاپن", rate: "۱۷۳٬۳۰۰", width: 150 },
];

const assetRoot = "/assets/icons/rates";

export function CurrencyTicker() {
  return (
    <section className="currency-ticker" aria-label="نرخ امروز ارز">
      <div className="currency-ticker__bar">
        <div className="currency-ticker__rates" id="rates">
          <div className="currency-ticker__track">
            {[0, 1, 2, 3].map((copyIndex) => (
              <div
                className="currency-ticker__group"
                key={copyIndex}
                aria-hidden={copyIndex === 1 ? true : undefined}
              >
                {rates.map(({ currency, rate, width }) => (
                  <div className="currency-ticker__item-wrap" key={currency}>
                    <p className="currency-ticker__item" style={{ width }}>
                      <span className="currency-ticker__price">
                        <img
                          src={`${assetRoot}/I1-3714-4034-32981-691-5805-4028-31913-3585-67804.svg`}
                          alt=""
                          width="22"
                          height="10"
                        />
                        <b>{rate}</b>
                      </span>
                      <span className="currency-ticker__currency">{currency}</span>
                    </p>
                    <img
                      className="currency-ticker__divider"
                      src={`${assetRoot}/I1-3714-4050-32453.svg`}
                      alt=""
                      width="7"
                      height="29"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="currency-ticker__action">
          <span className="currency-ticker__blur" aria-hidden="true" />
          <a className="currency-ticker__button" href="#rates">
            <img
              src={`${assetRoot}/I1-3714-4198-30160.svg`}
              alt=""
              width="16"
              height="16"
            />
            <span>نرخ ارز امروز</span>
          </a>
        </div>
      </div>
    </section>
  );
}
