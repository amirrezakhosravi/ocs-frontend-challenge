import Image from "next/image";
import { messages } from "@/i18n";

const rateWidths = [152, 138, 162, 155, 172, 168, 162, 160, 150] as const;
const rates = messages.home.currencyTicker.rates.map((content, index) => ({ ...content, width: rateWidths[index] }));

const assetRoot = "/assets/icons/rates";

export function CurrencyTicker() {
  return (
    <section className="currency-ticker" aria-label={messages.home.currencyTicker.sectionLabel}>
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
                        <Image
                          src={`${assetRoot}/I1-3714-4034-32981-691-5805-4028-31913-3585-67804.svg`}
                          alt=""
                          width={22}
                          height={10}
                          unoptimized
                        />
                        <b>{rate}</b>
                      </span>
                      <span className="currency-ticker__currency">{currency}</span>
                    </p>
                    <Image
                      className="currency-ticker__divider"
                      src={`${assetRoot}/I1-3714-4050-32453.svg`}
                      alt=""
                      width={7}
                      height={29}
                      unoptimized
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
            <Image
              src={`${assetRoot}/I1-3714-4198-30160.svg`}
              alt=""
              width={16}
              height={16}
              unoptimized
            />
            <span>{messages.home.currencyTicker.action}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
