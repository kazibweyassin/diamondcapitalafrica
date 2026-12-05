import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import RotatingPhones from "@/components/RotatingPhones";
import { company } from "@/data/content";
import {
  tantalumEnquiryPath,
  tantalumEnquiryPathZh,
  tantalumFaqs,
  tantalumHeroImage,
  tantalumHighlights,
  tantalumIntro,
  tantalumSections,
  tantalumWhatsAppHref,
  tantalumWhatsAppTextZh,
  tantalumZh,
  tantalumZhPath,
} from "@/data/tantalum";
import { tantalumJsonLd } from "@/lib/seo";

export default function TantalumLanding({ lang }: { lang: "en" | "zh" }) {
  const zh = lang === "zh";
  const copy = zh
    ? {
        eyebrow: tantalumZh.eyebrow,
        h1: tantalumZh.h1,
        lede: tantalumZh.lede,
        introTitle: tantalumZh.introTitle,
        intro: tantalumZh.intro,
        highlights: tantalumZh.highlights,
        enquiryTitle: tantalumZh.enquiryTitle,
        enquiryBody: tantalumZh.enquiryBody,
        cta: tantalumZh.cta,
        ctaHref: tantalumEnquiryPathZh,
        statusLabel: tantalumZh.statusLabel,
        statusBody: tantalumZh.statusBody,
        sections: tantalumZh.sections,
        faqs: tantalumZh.faqs,
        faqTitle: tantalumZh.faqTitle,
        links: tantalumZh.links,
        switchHref: "/tantalum",
        switchLabel: "English",
        whatsappCta: tantalumZh.whatsappCta,
      }
    : {
        eyebrow: "Critical minerals enquiry desk",
        h1: "Tantalum and coltan from Kampala",
        lede: "Responsible 3TG enquiries for documented concentrate or metal. Gold remains the principal product. This is not a standing stock list.",
        introTitle: "A second mineral line, on written terms",
        intro: tantalumIntro,
        highlights: tantalumHighlights,
        enquiryTitle: "Send a tantalum enquiry",
        enquiryBody: `Contact ${company.contactName} with your company, country, product form, monthly volume, and destination. Simplified Chinese is available.`,
        cta: "Enquire about tantalum",
        ctaHref: tantalumEnquiryPath,
        statusLabel: "Status",
        statusBody:
          "This page is an enquiry desk. It is not a catalogue of standing tantalum stock, and it does not imply that a gold dealer licence covers coltan. A lot proceeds only under the applicable Uganda mineral dealer and export permits, with origin and chain-of-custody records the buyer can review.",
        sections: tantalumSections,
        faqs: tantalumFaqs,
        faqTitle: "Frequently asked questions",
        links: [
          {
            href: "/guides/tantalum-coltan-uganda",
            label: "Tantalum buyer guide",
          },
          { href: tantalumZhPath, label: "中文" },
          { href: "/sustainability", label: "Responsible sourcing" },
          { href: "/gold-in-uganda", label: "Gold in Uganda" },
          { href: "/services", label: "Gold services" },
        ],
        switchHref: tantalumZhPath,
        switchLabel: "中文",
        whatsappCta: null as string | null,
      };

  const whatsappHref = zh
    ? tantalumWhatsAppHref(company.phoneTel, tantalumWhatsAppTextZh)
    : null;

  return (
    <div lang={zh ? "zh-CN" : "en"}>
      <JsonLd data={tantalumJsonLd(lang)} />
      <section className="relative h-72 bg-primary md:h-96">
        <Image
          src={tantalumHeroImage}
          alt={
            zh
              ? "东非负责任矿产采购"
              : "Responsible mineral sourcing in East Africa"
          }
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 lg:px-8">
          <div className="mb-3">
            <Link
              href={copy.switchHref}
              className="inline-flex rounded border border-white/40 px-3 py-1 text-xs font-semibold text-white transition hover:border-gold hover:text-gold"
              hrefLang={zh ? "en" : "zh-CN"}
            >
              {copy.switchLabel}
            </Link>
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h1 className="max-w-3xl text-3xl font-bold text-white md:text-4xl">
            {copy.h1}
          </h1>
          <p className="mt-3 max-w-2xl text-white/80">{copy.lede}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-primary">
              {copy.introTitle}
            </h2>
            <p className="mb-6 leading-relaxed text-muted">{copy.intro}</p>
            <ul className="space-y-3">
              {copy.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <CheckCircle
                    size={16}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-section-alt p-6 md:p-8">
            <h3 className="mb-2 text-lg font-bold text-primary">
              {copy.enquiryTitle}
            </h3>
            <p className="mb-4 text-sm text-muted">{copy.enquiryBody}</p>
            <RotatingPhones variant="card" />
            <p className="mb-6 text-sm text-muted">{company.email}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={copy.ctaHref}
                className="inline-flex items-center gap-1 rounded bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-gold-light"
              >
                {copy.cta}
                <ArrowRight size={14} />
              </Link>
              {whatsappHref && copy.whatsappCta ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20bd5a]"
                >
                  {copy.whatsappCta}
                  <ArrowRight size={14} />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <aside className="mt-12 rounded-lg border border-gold/30 bg-section-alt p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-dark">
            {copy.statusLabel}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
            {copy.statusBody}
          </p>
        </aside>

        {copy.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="mt-12 scroll-mt-24 border-t border-border pt-12"
          >
            <h2 className="mb-4 text-xl font-bold text-primary md:text-2xl">
              {section.title}
            </h2>
            <p className="max-w-3xl leading-relaxed text-muted">
              {section.body}
            </p>
          </section>
        ))}

        <section className="mt-12 border-t border-border pt-12">
          <h2 className="mb-6 text-xl font-bold text-primary md:text-2xl">
            {copy.faqTitle}
          </h2>
          <div className="divide-y divide-border rounded-lg border border-border bg-white">
            {copy.faqs.map((faq) => (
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
          {copy.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
            >
              {link.label}
              <ArrowRight size={14} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
