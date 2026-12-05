import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import RotatingPhones from "@/components/RotatingPhones";
import { company, internationalBuyerRegions } from "@/data/content";
import { goldFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gold in Uganda | Where to Buy from a Licensed Dealer",
  description:
    "Where to buy gold in Uganda: Diamond Capital Africa in Kampala sells assay-verified fine gold. FOB Kampala or CIF Dubai. Price on request.",
  path: "/gold-in-uganda",
  image: images.hero.sourcing,
  keywords: [
    "gold in Uganda",
    "where to buy gold Uganda",
    "gold exporter Uganda",
    "FOB Kampala gold",
    "wholesale gold bars",
    "gold dealer Uganda",
    "buy gold bars Uganda",
    "CIF Dubai gold Uganda",
    "gold export Europe Uganda",
  ],
});

const highlights = [
  "Assay-verified fine gold, with the certificate on the lot",
  "10 oz, 1 kg, and 12.5 kg bars where the lot allows",
  "FOB Kampala or CIF Dubai",
  "Price on request, settled in USD",
  "Export documentation for institutional buyers",
];

const sections = [
  {
    title: "Buy gold from a licensed Kampala dealer",
    body: "Diamond Capital Africa sells assay-verified fine gold from Kampala. The written offer states the kilos, purity, price, and incoterm before you commit.",
  },
  {
    title: "What you can request",
    body: "Typical formats are 10 oz, 1 kg, and 12.5 kg bars where the lot allows. Tell us your company, country, monthly kilos, and whether you want FOB Kampala or CIF Dubai.",
  },
  {
    title: "Delivery from Kampala",
    body: "Experienced buyers can collect FOB Kampala. Middle East importers can take CIF Dubai. European buyers can ask for escorted insured delivery. Bank of Uganda clearance and customs paperwork are part of the export where required.",
  },
  ...internationalBuyerRegions.map((region) => ({
    title: region.title,
    body: `${region.summary} ${region.points.join(" ")}`,
  })),
];

export default function GoldInUgandaPage() {
  const pageFaqs = goldFaqs;

  return (
    <>
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <section className="relative h-72 bg-primary md:h-96">
        <Image
          src={images.hero.sourcing}
          alt="Raw gold sourced in Uganda"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-bold text-white md:text-4xl">
            Buy gold in Uganda from a licensed dealer
          </h1>
          <p className="mt-3 max-w-2xl text-white/80">
            {company.name} sells assay-verified fine gold from Kampala, with
            FOB Kampala or CIF Dubai delivery. The price is on request.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-primary">
              Why buyers purchase from {company.shortName}
            </h2>
            <p className="mb-6 leading-relaxed text-muted">
              The contract is with {company.name}. You receive a written offer
              with quantity, purity, price, and delivery before you commit.
            </p>
            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted">
                  <CheckCircle size={16} className="mt-0.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-section-alt p-6 md:p-8">
            <h3 className="mb-2 text-lg font-bold text-primary">Talk to our team</h3>
            <p className="mb-4 text-sm text-muted">
              Contact {company.contactName} with your company, country, monthly
              kilos, and delivery.
            </p>
            <RotatingPhones variant="card" />
            <p className="mb-6 text-sm text-muted">{company.email}</p>
            <Link
              href="/contact?subject=Buy%20Gold"
              className="inline-flex items-center gap-1 rounded bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-gold-light"
            >
              Get in touch
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {sections.map((section) => (
          <section key={section.title} className="mt-12 border-t border-border pt-12">
            <h2 className="mb-4 text-xl font-bold text-primary md:text-2xl">
              {section.title}
            </h2>
            <p className="max-w-3xl leading-relaxed text-muted">{section.body}</p>
          </section>
        ))}

        <section className="mt-12 border-t border-border pt-12">
          <h2 className="mb-6 text-xl font-bold text-primary md:text-2xl">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-border rounded-lg border border-border bg-white">
            {pageFaqs.map((faq) => (
              <details key={faq.question} className="px-5 py-4 sm:px-6">
                <summary className="cursor-pointer list-none text-sm font-semibold text-primary sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/how-to-buy"
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
          >
            How to buy gold
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
          >
            Buyer guides
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
          >
            Gold services
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/operations"
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
          >
            Refinery & centres
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/news"
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
          >
            Uganda gold news
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/tantalum"
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
          >
            Tantalum & coltan
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </>
  );
}