import type { Metadata } from "next";
import { buyerProcedureSteps } from "@/data/buyer-education";
import { company, companyFacts, services, socialLinks } from "@/data/content";
import type { FaqItem } from "@/data/faqs";
import { investmentFaqs, investmentPageMeta } from "@/data/investment";
import {
  tantalumEnquiryPath,
  tantalumEnquiryPathZh,
  tantalumFaqs,
  tantalumZh,
  tantalumZhPath,
} from "@/data/tantalum";

const PRODUCTION_SITE_URL = "https://www.diamondcapitalafrica.com";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");

  if (process.env.VERCEL_ENV === "production") {
    if (!configured || configured.includes("localhost")) return PRODUCTION_SITE_URL;
    return configured;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return configured ?? PRODUCTION_SITE_URL;
}

export const siteUrl = resolveSiteUrl();

export const defaultOgImage = "/opengraph-image";
export const defaultOgImageSize = { width: 1200, height: 630 };

/** Shared keywords. Keep aligned with public/llms.txt */
export const siteKeywords = [
  "buy gold Uganda",
  "gold exporter Uganda",
  "FOB Kampala gold",
  "CIF Dubai gold",
  "wholesale gold bars",
  "gold dealer Uganda",
  "gold bullion Uganda",
  "gold bullion Africa",
  "buy gold bars Africa",
  "gold export Uganda",
  "gold export Africa",
  "secure gold shipping Uganda",
  "ship gold Uganda",
  "gold shipping Entebbe",
  "physical gold Uganda",
  "gold savings Uganda",
  "licensed gold dealer Uganda",
  "responsible gold sourcing",
  "gold assay testing",
  "East Africa gold",
  "Central Africa gold",
  "gold Uganda",
  "gold Africa",
  "gold investment East Africa",
  company.name,
  company.shortName,
] as const;

export function absoluteUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
  robots?: Metadata["robots"];
  locale?: string;
  languages?: Record<string, string>;
}

export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  type = "website",
  publishedTime,
  keywords,
  robots,
  locale,
  languages,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const fullTitle = `${title} | ${company.name}`;
  const isBrandedOg = image === defaultOgImage;
  const languageUrls = languages
    ? Object.fromEntries(
        Object.entries(languages).map(([code, langPath]) => [
          code,
          absoluteUrl(langPath),
        ]),
      )
    : undefined;

  return {
    title,
    description,
    keywords: keywords ?? [...siteKeywords],
    alternates: {
      canonical: url,
      ...(languageUrls ? { languages: languageUrls } : {}),
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: company.name,
      locale: locale ?? "en_UG",
      type,
      images: [
        {
          url: imageUrl,
          alt: company.name,
          ...(isBrandedOg ? defaultOgImageSize : {}),
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          ...(isBrandedOg ? defaultOgImageSize : {}),
        },
      ],
    },
    ...(robots ? { robots } : {}),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    alternateName: company.shortName,
    url: siteUrl,
    logo: absoluteUrl("/Logo.png"),
    description: `${companyFacts.businessType}. ${company.description}`,
    slogan: company.tagline,
    email: company.email,
    telephone: company.phoneTel,
    foundingDate: String(company.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: "Kampala",
      addressRegion: "Central Region",
      addressCountry: "UG",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: company.phoneTel,
      contactType: "customer service",
      email: company.email,
      availableLanguage: ["English", "Chinese"],
      areaServed: ["UG", "CD", "Africa"],
    },
    areaServed: [
      { "@type": "Country", name: "Uganda" },
      { "@type": "Country", name: "Democratic Republic of the Congo" },
      { "@type": "Place", name: "East Africa" },
      { "@type": "Place", name: "Central Africa" },
    ],
    knowsAbout: [
      "Gold dealing",
      "Wholesale gold bars",
      "Gold bullion supply",
      "Secure gold shipping",
      "Gold export",
      "Fire assay",
      "LBMA gold bars",
      "Responsible gold sourcing",
      "Physical gold savings",
      "Gold refining",
      "Tantalum",
      "Coltan",
      "Responsible 3TG mineral sourcing",
      "钽",
      "钶钽铁矿",
    ],
    sameAs: socialLinks.map((link) => link.href),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: company.name,
    image: absoluteUrl("/Logo.png"),
    url: siteUrl,
    telephone: company.phoneTel,
    email: company.email,
    description: company.description,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 0.3163,
      longitude: 32.5825,
    },
    areaServed: ["Uganda", "East Africa", "Central Africa"],
    serviceType: [
      "Sale of assay-verified fine gold",
      "Secure gold shipping",
      "Gold bullion supply",
      "Gold export",
      "Gold assay testing",
    ],
  };
}

const serviceSchemaOrder = [
  "buying",
  "shipping",
  "export",
  "assay",
  "buyer-due-diligence",
  "refining",
];

export function servicesJsonLd() {
  const ordered = [...services].sort((a, b) => {
    const ai = serviceSchemaOrder.indexOf(a.id);
    const bi = serviceSchemaOrder.indexOf(b.id);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Gold services in Uganda",
    itemListElement: ordered.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: absoluteUrl(`/services#${service.id}`),
        provider: {
          "@type": "Organization",
          name: company.name,
          url: siteUrl,
        },
        areaServed: ["Uganda", "East Africa", "Central Africa"],
      },
    })),
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: siteUrl,
    description: company.description,
    inLanguage: "en-UG",
    about: {
      "@type": "Thing",
      name: "Licensed gold dealer and exporter of assay-verified fine gold in Uganda",
    },
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: absoluteUrl("/Logo.png"),
    },
  };
}

/** Service listings only. Avoid Product/Offer JSON-LD: quote-based bullion is not fixed-price merchant inventory. */
export function goldOfferingsJsonLd() {
  const provider = {
    "@type": "Organization" as const,
    name: company.name,
    url: siteUrl,
  };

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Gold offerings from Diamond Capital Africa",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Buy gold",
          description:
            "Assay-verified fine gold. 10 oz, 1 kg, and 12.5 kg bars where the lot allows. FOB Kampala or CIF Dubai. The written offer states quantity, purity, price, and incoterm. Price on request.",
          url: absoluteUrl("/services#buying"),
          provider,
          areaServed: ["Uganda", "East Africa", "Central Africa", "Worldwide"],
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Service",
          name: "Secure gold shipping",
          description:
            "Insured shipment for any client, including gold the client already holds. The quote names the route, the insurance, and the point where risk passes. Air cargo from Uganda leaves through Entebbe.",
          url: absoluteUrl("/services#shipping"),
          provider,
          areaServed: ["Uganda", "East Africa", "Central Africa"],
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "Gold Savings",
          description:
            "Physical fine gold accumulation from $20 via USDT. Redeem from 20 g at Kampala or Arua.",
          url: absoluteUrl("/gold-savings"),
          provider,
          areaServed: ["Uganda", "East Africa", "Central Africa", "Worldwide"],
        },
      },
    ],
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  datePublished,
  sourceUrl,
  type = "NewsArticle",
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  sourceUrl?: string | null;
  type?: "NewsArticle" | "Article";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description,
    url: absoluteUrl(path),
    datePublished,
    author: { "@type": "Organization", name: company.name },
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/Logo.png") },
    },
    mainEntityOfPage: absoluteUrl(path),
    ...(sourceUrl ? { isBasedOn: sourceUrl } : {}),
  };
}

/**
 * Structured data for the public investment opportunity page only.
 * Does not alter homepage, organization, or other page SEO.
 */
export function investmentOpportunityJsonLd() {
  const pagePath = "/investors/investment-opportunity";
  const pageUrl = absoluteUrl(pagePath);
  const pdfUrl = absoluteUrl(
    "/investors/diamond-capital-africa-investment-overview-2026.pdf"
  );
  const pageName = investmentPageMeta.title;
  const pageDescription = investmentPageMeta.description;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${pageName} | ${company.name}`,
        description: pageDescription,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: {
          "@type": "Thing",
          name: "Proposed East Africa precious-metals processing platform",
          description:
            "Development-stage capital formation for a planned gold refinery, assay laboratory and responsible-sourcing infrastructure. Preliminary assumptions subject to due diligence.",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/images/heroes/operations.jpg"),
        },
        inLanguage: "en-UG",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Investors",
            item: absoluteUrl("/about#investors"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: pageName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "DigitalDocument",
        "@id": `${pdfUrl}#document`,
        name: "Diamond Capital Africa Investment Overview 2026",
        description:
          "Public overview of the proposed integrated precious-metals processing platform, preliminary capital requirement, project components and investor engagement process. Not a confidential memorandum or offer of securities.",
        url: pdfUrl,
        encodingFormat: "application/pdf",
        inLanguage: "en",
        author: {
          "@type": "Organization",
          name: company.name,
          url: siteUrl,
        },
        about:
          "Strategic investment opportunity — proposed gold refinery and assay laboratory",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: investmentFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

/** Structured data for the public tantalum enquiry page. Enquiry desk, not inventory. */
export function tantalumJsonLd(lang: "en" | "zh" = "en") {
  const zh = lang === "zh";
  const pagePath = zh ? tantalumZhPath : "/tantalum";
  const pageUrl = absoluteUrl(pagePath);
  const enUrl = absoluteUrl("/tantalum");
  const zhUrl = absoluteUrl(tantalumZhPath);
  const guideUrl = absoluteUrl("/guides/tantalum-coltan-uganda");
  const faqs = zh ? tantalumZh.faqs : tantalumFaqs;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: zh
          ? `坎帕拉钽矿与钶钽铁矿询盘 | ${company.name}`
          : `Tantalum and coltan from Kampala | ${company.name}`,
        description: zh
          ? "钽矿与钶钽铁矿询盘窗口。需产地文件与3TG尽职调查。非现货库存。黄金仍是主业。"
          : "Enquiry desk for responsible tantalum and coltan. OECD-aligned 3TG due diligence. Not a standing stock catalogue. Gold remains the principal product.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: zh ? "zh-CN" : "en-UG",
        about: [
          { "@type": "Thing", name: "Tantalum" },
          { "@type": "Thing", name: "Coltan" },
          { "@type": "Thing", name: zh ? "钽" : "3TG conflict minerals due diligence" },
          { "@type": "Thing", name: zh ? "钶钽铁矿" : "China tantalum import" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: zh ? "首页" : "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: zh ? "钽矿与钶钽铁矿" : "Tantalum and coltan",
            item: enUrl,
          },
          ...(zh
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "中文",
                  item: zhUrl,
                },
              ]
            : []),
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: zh ? "钽矿与钶钽铁矿询盘" : "Tantalum and coltan enquiries",
        serviceType: zh
          ? "负责任钽矿与钶钽铁矿询盘窗口"
          : "Responsible tantalum and coltan enquiry desk",
        description: zh
          ? "从坎帕拉提交有产地文件的钽铌精矿或钽金属询盘。档案无法核验即无报价。非现货库存。"
          : "Written enquiries for documented coltan concentrate or tantalum metal from Kampala. A lot is discussed only when origin, licence and assay records can support an offer. Not standing inventory.",
        url: pageUrl,
        inLanguage: zh ? "zh-CN" : "en-UG",
        provider: {
          "@type": "Organization",
          name: company.name,
          url: siteUrl,
        },
        areaServed: ["Uganda", "East Africa", "Central Africa", "China"],
        termsOfService: pageUrl,
        potentialAction: {
          "@type": "CommunicateAction",
          name: zh ? "提交钽矿询盘" : "Send a tantalum enquiry",
          target: absoluteUrl(zh ? tantalumEnquiryPathZh : tantalumEnquiryPath),
        },
        subjectOf: {
          "@type": "Article",
          name: "How to buy tantalum and coltan from Uganda",
          url: guideUrl,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: zh ? "zh-CN" : "en-UG",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

/** HowTo schema for the institutional buying procedure page. */
export function howToBuyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to buy gold from Diamond Capital Africa",
    description:
      "Procedure for institutional buyers to purchase assay-verified gold from a licensed Kampala dealer: enquiry, KYC, quote, assay, and delivery.",
    url: absoluteUrl("/how-to-buy"),
    totalTime: "P14D",
    supply: [
      {
        "@type": "HowToSupply",
        name: "Corporate KYC documents and proof of funds",
      },
    ],
    tool: [
      {
        "@type": "HowToTool",
        name: "Export enquiry via contact form or phone",
      },
    ],
    step: buyerProcedureSteps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
      url: absoluteUrl(`/how-to-buy#step-${index + 1}`),
    })),
  };
}