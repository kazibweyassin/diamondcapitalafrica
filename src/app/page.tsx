import { faqJsonLd, goldOfferingsJsonLd, pageMetadata } from "@/lib/seo";
import { goldFaqs } from "@/data/faqs";
import { company } from "@/data/content";
import HeroCarousel from "@/components/HeroCarousel";
import JsonLd from "@/components/JsonLd";
import Announcements from "@/components/Announcements";
import Presentations from "@/components/Presentations";
import MarketPrices from "@/components/MarketPrices";
import EventsCalendar from "@/components/EventsCalendar";
import CompanyStats from "@/components/CompanyStats";
import NetworkPromo from "@/components/NetworkPromo";
import BuyerOffer from "@/components/BuyerOffer";
import ArticleLead from "@/components/ArticleLead";
import ReportsSection from "@/components/ReportsSection";
import ESGHub from "@/components/ESGHub";
import FaqSection from "@/components/FaqSection";

export const metadata = pageMetadata({
  title: "Buy Gold Uganda | FOB Kampala & CIF Dubai",
  description: `${company.name} sells assay-verified fine gold from Kampala. 10 oz, 1 kg, and 12.5 kg bars where the lot allows. FOB Kampala or CIF Dubai. Price on request.`,
  path: "/",
  image: "/images/heroes/home-export.jpg",
  keywords: [
    "buy gold Uganda",
    "gold exporter Uganda",
    "FOB Kampala gold",
    "CIF Dubai gold",
    "wholesale gold bars",
    "gold bullion Uganda",
    "gold export East Africa",
    "buy gold bars Africa",
  ],
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={faqJsonLd(
          goldFaqs.filter((faq) => !/refinery/i.test(faq.question)),
        )}
      />
      <JsonLd data={goldOfferingsJsonLd()} />
      <HeroCarousel />
      <BuyerOffer />
      <ArticleLead />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-0 lg:grid-cols-2 lg:gap-12">
          <Announcements />
          <Presentations />
        </div>

        <div className="grid gap-0 lg:grid-cols-2 lg:gap-12">
          <MarketPrices />
          <EventsCalendar />
        </div>

        <ReportsSection />
      </div>

      <NetworkPromo />
      <CompanyStats />
      <ESGHub />
      <FaqSection />
    </>
  );
}