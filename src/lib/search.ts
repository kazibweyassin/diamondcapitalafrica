import { buyerGuides } from "@/data/buyer-education";
import { services, operations, company } from "@/data/content";
import type { SearchResult } from "@/types";

const staticPages: SearchResult[] = [
  {
    title: "Corporate Profile",
    href: "/about",
    excerpt: company.purpose,
    category: "About",
  },
  {
    title: "About Gold",
    href: "/about-gold",
    excerpt:
      "Why gold endures: scarcity, stability, symbolism, sustainability, and versatility.",
    category: "About",
  },
  {
    title: "Gold in Uganda",
    href: "/gold-in-uganda",
    excerpt:
      "Where to buy gold in Uganda: licensed dealer, FOB Kampala, and CIF Dubai.",
    category: "About",
  },
  {
    title: "Tantalum and coltan",
    href: "/tantalum",
    excerpt:
      "Enquiry desk for responsible tantalum and coltan from Kampala. OECD-aligned 3TG due diligence. Not a standing stock catalogue. China buyers welcome.",
    category: "Services",
  },
  {
    title: "乌干达钽矿与钶钽铁矿询盘",
    href: "/tantalum/zh",
    excerpt:
      "坎帕拉钽矿、钽铌精矿、钶钽铁矿中文询盘。需产地文件与3TG尽职调查。非现货库存。面向中国采购商。",
    category: "Services",
  },
  {
    title: "Secure gold shipping",
    href: "/services#shipping",
    excerpt:
      "Insured gold shipping for any client. Metal you already hold, or metal bought from Diamond Capital Africa. FOB Kampala, CIF Dubai, or escorted delivery.",
    category: "Services",
  },
  {
    title: "Buy Gold Bars",
    href: "/services#buying",
    excerpt:
      "Assay-verified fine gold. 10 oz, 1 kg, and 12.5 kg bars where the lot allows. FOB Kampala or CIF Dubai. Price on request.",
    category: "Services",
  },
  {
    title: "Strategic Investment Opportunity",
    href: "/investors/investment-opportunity",
    excerpt:
      "Proposed gold refinery, assay laboratory and integrated precious-metals platform — preliminary capital raise.",
    category: "Investors",
  },
  {
    title: "Investment Overview 2026 (PDF)",
    href: "/investors/diamond-capital-africa-investment-overview-2026.pdf",
    excerpt:
      "Public PDF: proposed precious-metals platform overview, preliminary capital requirement, project components and investor engagement process.",
    category: "Investors",
  },
  {
    title: "Institutional Gold Network",
    href: "/network",
    excerpt:
      "Buy assay-verified gold from Diamond Capital Africa. Buyer sign up and sign in. No membership fee.",
    category: "Network",
  },
  {
    title: "Buyer sign up",
    href: "/network/access",
    excerpt:
      "Sign up to buy gold from Diamond Capital Africa. No membership fee. A password is emailed after approval.",
    category: "Network",
  },
  {
    title: "Buyer sign in",
    href: "/network/login",
    excerpt:
      "Buyer sign in for the institutional portal. Request a purchase from Diamond Capital Africa.",
    category: "Network",
  },
  {
    title: "Our Services",
    href: "/services",
    excerpt:
      "Buy assay-verified fine gold, ship gold you already hold, clear an export, or book an assay.",
    category: "Services",
  },
  {
    title: "Operations",
    href: "/operations",
    excerpt: "Collection centres and proposed processing platform in Uganda.",
    category: "Operations",
  },
  {
    title: "Sustainability",
    href: "/sustainability",
    excerpt: "Responsible sourcing, environmental care, and community impact.",
    category: "Sustainability",
  },
  {
    title: "Contact Us",
    href: "/contact",
    excerpt: `${company.contactName}, ${company.phone} / ${company.phoneAlt}, ${company.address}`,
    category: "Contact",
  },
  {
    title: "Market Prices",
    href: "/#market-prices",
    excerpt: "Live gold spot price, UGX/USD, and DCA spot rates.",
    category: "Investors",
  },
  {
    title: "News & Announcements",
    href: "/news",
    excerpt: "Company announcements and investor presentations.",
    category: "News",
  },
  {
    title: "Annual Reports",
    href: "/#annual-reports",
    excerpt: "Annual reports and quarterly operational highlights for investors.",
    category: "Reports",
  },
];

export function buildSearchIndex(): SearchResult[] {
  const serviceResults: SearchResult[] = services.map((service) => ({
    title: service.title,
    href: `/services#${service.id}`,
    excerpt: service.description,
    category: "Services",
  }));

  const operationResults: SearchResult[] = operations.map((op) => ({
    title: op.title,
    href: `/operations#${op.id}`,
    excerpt: op.description,
    category: "Operations",
  }));

  const guideResults: SearchResult[] = buyerGuides.map((guide) => ({
    title: guide.title,
    href: `/guides/${guide.slug}`,
    excerpt: guide.description,
    category: "Guides",
  }));

  return [
    ...staticPages,
    ...serviceResults,
    ...operationResults,
    ...guideResults,
  ];
}

export function searchContent(query: string): SearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return buildSearchIndex().filter((item) => {
    const haystack = `${item.title} ${item.excerpt} ${item.category}`.toLowerCase();
    return haystack.includes(normalized);
  });
}