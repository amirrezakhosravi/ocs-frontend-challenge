import { SiteHeader } from "@/components/layout/site-header";
import { Articles } from "@/components/home/articles";
import { ConsultationBanner } from "@/components/home/consultation-banner";
import { CurrencyTicker } from "@/components/home/currency-ticker";
import { Hero } from "@/components/home/hero";
import { PriceBoard } from "@/components/home/price-board";
import { Services } from "@/components/home/services";
import { SiteFooter } from "@/components/layout/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="min-w-0">
        <Hero />
        <Services />
        <PriceBoard />
        <CurrencyTicker />
        <Articles />
        <ConsultationBanner />
      </main>
      <SiteFooter />
    </>
  );
}
