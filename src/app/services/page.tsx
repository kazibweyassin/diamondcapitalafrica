import Link from "next/link";
import { internationalBuyerRegions, services } from "@/data/content";
import { images } from "@/data/images";
import JsonLd from "@/components/JsonLd";
import TrustPrequalBlock from "@/components/TrustPrequalBlock";
import { pageMetadata, servicesJsonLd } from "@/lib/seo";
import ServiceSectionNav from "@/components/ServiceSectionNav";
import { ArrowRight } from "lucide-react";

const serviceOrder = [
  "buying",
  "shipping",
  "export",
  "assay",
  "buyer-due-diligence",
  "refining",
];

const barFormats = ["10 oz", "1 kg", "12.5 kg"];

export const metadata = pageMetadata({
  title: "Gold Services | Buy, Ship, Export & Assay",
  description:
    "Buy assay-verified gold, ship a gold lot you already hold, clear an export from Uganda, or book an assay. Diamond Capital Africa, Kampala.",
  path: "/services",
  image: images.pageHero.services,
  keywords: [
    "buy gold bars Uganda",
    "secure gold shipping",
    "gold export Uganda",
    "CIF Dubai gold export",
    "FOB Kampala gold",
    "gold shipping Entebbe",
    "fire assay Uganda",
    "gold buyer due diligence",
  ],
});

export default function ServicesPage() {
  const ordered = [...services].sort(
    (a, b) => serviceOrder.indexOf(a.id) - serviceOrder.indexOf(b.id),
  );

  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <section className="bg-primary">
        <div className="mx-auto max-w-3xl px-4 py-14 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            Services
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
            Buy gold. Ship gold. Clear the export.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            One desk in Kampala for a purchase, a shipment of gold you already
            hold, export documents, or an assay. The quote names the route and
            the price before anything moves.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact?subject=Buy%20Gold"
              className="inline-flex min-h-11 items-center gap-2 rounded bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-gold-light"
            >
              Buy gold
              <ArrowRight size={16} />
            </Link>
            <Link
              href="#shipping"
              className="inline-flex min-h-11 items-center rounded border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Ship gold
            </Link>
          </div>
        </div>
      </section>

      <ServiceSectionNav
        items={ordered.map((service) => ({
          id: service.id,
          shortTitle: service.shortTitle,
        }))}
      />

      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        {ordered.map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-28 border-b border-border py-12 lg:scroll-mt-36 lg:py-16"
          >
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {service.shortTitle}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-primary sm:text-3xl">
                  {service.title}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-base font-medium text-foreground">
                  {service.tagline}
                </p>
                <p className="mt-3 leading-relaxed text-muted">
                  {service.description}
                </p>
                {service.id === "buying" && (
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-4">
                    {barFormats.map((format) => (
                      <div key={format}>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-gold">
                          Bar
                        </dt>
                        <dd className="mt-1 text-lg font-bold text-primary">
                          {format}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                {service.highlights.length > 0 && (
                  <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                    {service.highlights
                      .filter(
                        (item) =>
                          service.id !== "buying" || item.label !== "Form",
                      )
                      .map((item) => (
                      <div key={item.label}>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-primary">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="border-l-2 border-gold pl-3 text-sm leading-relaxed text-foreground"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                {"deliveryOptions" in service && service.deliveryOptions && (
                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {service.deliveryOptions.map((option) => (
                      <div key={option.name}>
                        <h3 className="text-sm font-semibold text-primary">
                          {option.name}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {option.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(service.cta.subject)}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
                  >
                    {service.cta.label}
                    <ArrowRight size={16} />
                  </Link>
                  {"guide" in service && service.guide && (
                    <Link
                      href={service.guide.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded border border-border px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-gold"
                    >
                      {service.guide.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="border-b border-border py-12 lg:py-16">
          <h2 className="text-2xl font-bold text-primary">Where buyers take delivery</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            A purchase quote can include the shipment. These are the routes we
            write into the offer.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {internationalBuyerRegions.map((region) => (
              <article key={region.id}>
                <h3 className="text-lg font-bold text-primary">{region.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {region.summary}
                </p>
                <Link
                  href={`/contact?subject=${encodeURIComponent(region.cta.subject)}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
                >
                  {region.cta.label}
                  <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <TrustPrequalBlock plain />
        </section>
      </div>
    </>
  );
}
