import { images } from "./images";

export const company = {
  name: "Diamond Capital Africa",
  shortName: "Diamond Capital",
  tagline: "Assay-verified gold. FOB Kampala and CIF Dubai.",
  description:
    "Licensed gold dealer and exporter in Kampala, Uganda. Sells assay-verified fine gold, FOB Kampala or CIF Dubai, price on request. Ships gold a client already holds.",
  purpose:
    "Our purpose is to advance Africa's formal gold economy with integrity—connecting verified upstream production to institutional markets while developing modern processing infrastructure.",
  contactName: "Tim",
  email: "info@diamondcapitalafrica.com",
  investorsEmail: "investors@diamondcapitalafrica.com",
  privacyEmail: "privacy@diamondcapitalafrica.com",
  phone: "+256 791 462 554",
  phoneTel: "+256 791 462 554",
  /** Second inquiry line. WhatsApp and listed phones rotate this with phone every 3 days; the off-duty number stays as fallback. */
  phoneAlt: "+90 536 897 6110",
  phoneAltTel: "+905368976110",
  whatsappUrl:
    "https://wa.me/256791462554?text=Hello%2C%20I%20want%20to%20buy%20gold.%20My%20company%2C%20country%2C%20monthly%20kilos%2C%20and%20delivery%20(FOB%20Kampala%20or%20CIF%20Dubai)%3A",
  whatsappUrlAlt:
    "https://wa.me/905368976110?text=Hello%2C%20I%20want%20to%20buy%20gold.%20My%20company%2C%20country%2C%20monthly%20kilos%2C%20and%20delivery%20(FOB%20Kampala%20or%20CIF%20Dubai)%3A",
  address: "Plot 42, Nakasero Road, Kampala, Uganda",
  founded: 2012,
};

/** Public social profiles (footer + organization sameAs). */
export const socialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/diamond-capital-africa/",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/diamondcapit/",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/xentesolutions/",
  },
] as const;

/** Canonical facts for search engines and AI. Keep aligned with the live site. */
export const companyFacts = {
  legalName: "Diamond Capital Africa",
  businessType:
    "Licensed gold dealer and exporter of assay-verified fine gold",
  headquarters: "Plot 42, Nakasero Road, Kampala, Uganda",
  region: "Nakasero, Kampala",
  purityStandard: "Assay-verified fine gold (target institutional standard)",
  primaryActivities: [
    "Sale of assay-verified fine gold to institutional buyers",
    "FOB Kampala and CIF Dubai delivery, where agreed",
    "Insured shipment of gold a client already holds, or gold bought from Diamond Capital Africa",
    "Assay documentation and export clearance for the buyer",
    "Written offers with quantity, purity, price, and incoterm",
  ],
  contactPerson: "Tim",
  phone: company.phone,
  phoneAlt: company.phoneAlt,
  email: company.email,
  website: "https://www.diamondcapitalafrica.com",
};

export const collectionCentres = ["Kampala", "Arua"] as const;

export const internationalBuyerRegions = [
  {
    id: "dubai",
    title: "Dubai & Middle East buyers",
    summary:
      "Institutional gold supply coordination with CIF Dubai delivery or FOB Kampala collection, subject to availability, KYC and definitive agreements.",
    points: [
      "CIF Dubai: freight and insurance arrangements for UAE importers and re-export hubs where agreed",
      "FOB Kampala: experienced buyers arrange insured uplift from approved vault facilities",
      "Assay documentation, serialised bars where applicable, OECD-aligned traceability",
      "USD settlement; BoU export clearance and full customs documentation where required",
    ],
    cta: { label: "Enquire about CIF Dubai export", subject: "Export Services" },
  },
  {
    id: "europe",
    title: "European buyers",
    summary:
      "Source African gold with documentation suited to EU due diligence expectations and multi-currency settlement.",
    points: [
      "Assay-verified fine gold with certificates and chain-of-custody records",
      "OECD Due Diligence Guidance aligned sourcing for European importers and refiners",
      "EUR or USD settlement; export documentation prepared for EU customs",
      "Escorted insured delivery or FOB Kampala collection for institutional buyers",
    ],
    cta: { label: "Enquire about European export", subject: "Export Services" },
  },
] as const;

export const navItems = [
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Corporate Profile", href: "/about" },
      { label: "About Gold", href: "/about-gold" },
      { label: "Tantalum", href: "/tantalum" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Our Values", href: "/about#values" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Buy gold", href: "/contact?subject=Buy%20Gold" },
      { label: "Tantalum", href: "/tantalum" },
      { label: "How to Buy Gold", href: "/how-to-buy" },
      { label: "Secure gold shipping", href: "/services#shipping" },
      { label: "Export Services", href: "/services#export" },
      { label: "Assay & Testing", href: "/services#assay" },
      { label: "Supplier Due Diligence for Buyers", href: "/services#buyer-due-diligence" },
      { label: "Buyer Guides", href: "/guides" },
    ],
  },
  {
    label: "Operations",
    href: "/operations",
    children: [
      { label: "Planned Processing Platform", href: "/operations#refinery" },
      { label: "Collection Centres", href: "/operations#centres" },
      { label: "Supply Chain", href: "/operations#supply-chain" },
    ],
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: [
      { label: "Responsible Sourcing", href: "/sustainability#sourcing" },
      { label: "Community Impact", href: "/sustainability#community" },
      { label: "Environmental Care", href: "/sustainability#environment" },
    ],
  },
  {
    label: "Investors",
    href: "/about#investors",
    children: [
      {
        label: "Investment Opportunity",
        href: "/investors/investment-opportunity",
      },
      {
        label: "Invest in Uganda",
        href: "/invest",
      },
      { label: "How to Buy Gold", href: "/how-to-buy" },
      { label: "About Gold", href: "/about-gold" },
      { label: "Buyer Guides", href: "/guides" },
      { label: "Market Data", href: "/#market-prices" },
      { label: "News & Announcements", href: "/#announcements" },
      { label: "Compliance", href: "/about#compliance" },
    ],
  },
  {
    label: "Network",
    href: "/network",
    children: [
      { label: "Buyer sign up", href: "/network/access" },
      { label: "Buyer sign in", href: "/network/login" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const heroSlides = [
  {
    id: 1,
    image: images.hero.export,
    title: "Buy assay-verified gold from Kampala",
    description:
      "Institutional buyers purchase fine gold from Diamond Capital Africa. Delivery is FOB Kampala or CIF Dubai. The price is on request.",
    cta: { label: "Buy gold", href: "/contact?subject=Buy%20Gold" },
    tab: "Buy gold",
  },
  {
    id: 2,
    image: images.hero.sourcing,
    title: "10 oz, 1 kg, and 12.5 kg bars",
    description:
      "Formats follow the lot. Each written offer states the kilos, the assay, the price, and the incoterm before you commit.",
    cta: { label: "Request this offer", href: "/contact?subject=Buy%20Gold" },
    tab: "The offer",
  },
  {
    id: 3,
    image: images.pageHero.operations,
    title: "FOB Kampala or CIF Dubai",
    description:
      "Middle East importers can take CIF Dubai. Experienced buyers can collect FOB Kampala. Settlement is in USD.",
    cta: { label: "How to buy", href: "/how-to-buy" },
    tab: "Delivery",
  },
];

/** Public commercial offer. Quantity is quoted per lot. Do not invent a stock figure. */
export const buyerOffer = {
  eyebrow: "Current offer",
  title: "Assay-verified fine gold",
  summary:
    "Buy from Diamond Capital Africa. Tell us your company, country, monthly kilos, and delivery. We reply with a written offer.",
  terms: [
    { label: "Form", value: "10 oz, 1 kg, and 12.5 kg bars, where the lot allows" },
    { label: "Purity", value: "Assay certificate issued with the lot" },
    { label: "Delivery", value: "FOB Kampala or CIF Dubai" },
    { label: "Price", value: "On request, against the spot price" },
    { label: "Settlement", value: "USD" },
  ],
  note: "The written offer confirms the kilos available for that lot, the purity, the price, and the incoterm.",
  cta: { label: "Buy gold", href: "/contact?subject=Buy%20Gold" },
} as const;

export const marketPrices = [
  { label: "GOLD (US$/oz)", value: "4,244", change: -0.31 },
  { label: "UGX/USD", value: "3,785", change: 0.12 },
  { label: "DCA Spot (US$/g)", value: "136.45", change: 0.08 },
];

export { events } from "./events";

export const companyStats = [
  { label: "Product", value: "Fine gold", suffix: "assay with the lot" },
  { label: "Formats", value: "10 oz · 1 kg · 12.5 kg", suffix: "where the lot allows" },
  { label: "Delivery", value: "FOB or CIF", suffix: "Kampala or Dubai" },
  { label: "Price", value: "On request", suffix: "USD settlement" },
  { label: "Headquarters", value: "Kampala", suffix: "Nakasero, Uganda" },
  { label: "Offices", value: "2", suffix: "Kampala & Arua" },
];

export const quarterlyStats = {
  period: "Development update",
  asAt: "Preliminary planning assumptions — subject to due diligence",
  metrics: [
    {
      label: "Capital requirement",
      value: "USD 4M",
      suffix: "preliminary",
    },
    {
      label: "Initial capacity",
      value: "50",
      suffix: "kg/month planned",
    },
    {
      label: "Expansion target",
      value: "150",
      suffix: "kg/month planned",
    },
    {
      label: "Development path",
      value: "9–12",
      suffix: "months indicative",
    },
    {
      label: "Collection centres",
      value: "2",
      suffix: "Kampala & Arua",
    },
    {
      label: "Traceability goal",
      value: "OECD",
      suffix: "aligned chain of custody",
    },
  ],
};

export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Information we collect",
        body: "We collect information you provide through contact forms, including your name, email, phone number, and message content. We also collect basic usage data such as pages visited and browser type.",
      },
      {
        heading: "How we use your information",
        body: "Your information is used to respond to enquiries, provide quotes, and improve our services. We do not sell personal data to third parties.",
      },
      {
        heading: "Data storage",
        body: "Enquiry submissions are stored securely on our servers in compliance with Uganda's Data Protection and Privacy Act.",
      },
      {
        heading: "Contact",
        body: `For privacy-related questions, email ${company.privacyEmail}.`,
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    sections: [
      {
        heading: "Website use",
        body: `This website is provided for informational purposes about ${company.name}'s gold dealing, export coordination and proposed processing-platform development. Content does not constitute financial advice or an offer of securities.`,
      },
      {
        heading: "Market data",
        body: "Gold prices displayed on this site are indicative and sourced from public APIs. They may differ from our actual buying and selling rates. Contact us for live quotes.",
      },
      {
        heading: "Documents",
        body: "Reports and presentations are published on this site as they become available. Contact us for investor materials not yet listed here.",
      },
      {
        heading: "Governing law",
        body: "These terms are governed by the laws of the Republic of Uganda.",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    sections: [
      {
        heading: "What are cookies",
        body: "Cookies are small text files stored on your device. We use local storage for essential site functionality such as enquiry history and cookie consent preferences.",
      },
      {
        heading: "Cookies we use",
        body: "Essential storage: enquiry records (localStorage), cookie consent preference (localStorage), and market price cache (sessionStorage). No third-party advertising cookies are used.",
      },
      {
        heading: "Managing cookies",
        body: "You can clear site data through your browser settings at any time. Declining cookies will hide the consent banner but essential local storage may still be used for form functionality.",
      },
    ],
  },
};

export const esgCards = [
  {
    image: images.esg.sourcing,
    title: "Responsible sourcing",
    description:
      "We maintain zero-tolerance for conflict gold and design chain-of-custody controls aligned with OECD Due Diligence Guidance.",
  },
  {
    image: images.esg.environment,
    title: "Environmental stewardship",
    description:
      "The proposed processing platform is being designed with modern environmental controls, including closed-loop water systems and energy-efficient equipment where practicable.",
  },
  {
    image: images.esg.community,
    title: "Our people & communities",
    description:
      "We prioritise fair dealing with mining partners and community engagement across the regions where we operate and plan to expand.",
  },
];

export const serviceProcess = [
  { step: 1, label: "Enquire", href: "/contact?subject=Buy%20Gold" },
  { step: 2, label: "Assay", href: "/services#assay" },
  { step: 3, label: "Offer", href: "/services#buying" },
  { step: 4, label: "Export", href: "/services#export" },
];

export const services = [
  {
    id: "buying",
    title: "Buy gold from DCA",
    shortTitle: "Buy gold",
    tagline: "Assay-verified fine gold. Price on request.",
    description:
      "Institutional buyers purchase assay-verified fine gold from Diamond Capital Africa. Formats are 10 oz, 1 kg, and 12.5 kg bars where the lot allows. Delivery is FOB Kampala or CIF Dubai. The written offer states quantity, purity, price, and incoterm.",
    image: images.services.buying,
    highlights: [
      { label: "Form", value: "10 oz, 1 kg, 12.5 kg" },
      { label: "Purity", value: "Assay with the lot" },
      { label: "Delivery", value: "FOB or CIF" },
    ],
    features: [
      "Written offer before you commit",
      "Assay certificate with the lot",
      "FOB Kampala or CIF Dubai",
      "USD settlement",
    ],
    steps: [
      "Send your company, country, monthly kilos, and delivery preference",
      "Receive a written offer with quantity, purity, price, and incoterm",
      "Complete KYC and the sale contract, then take delivery",
    ],
    cta: { label: "Buy gold", subject: "Buy Gold" },
  },
  {
    id: "refining",
    title: "Gold Refining",
    shortTitle: "Refining",
    tagline: "Planned modern refining capability",
    description:
      "Diamond Capital Africa is developing a proposed gold refinery as part of an integrated precious-metals processing platform. Planned initial capacity is approximately 50 kg per month, subject to financing, licensing and commissioning.",
    image: images.services.refining,
    highlights: [
      { label: "Status", value: "Proposed" },
      { label: "Planned start", value: "50 kg/mo" },
      { label: "Expansion", value: "Up to 150 kg/mo" },
    ],
    features: [
      "Planned institutional-grade refining capability",
      "Modern assay laboratory (proposed)",
      "Serial-numbered certification (target)",
      "Partner processing coordination during development",
    ],
    steps: [
      "Project validation, engineering design and permitting",
      "Equipment procurement, construction and commissioning",
      "Pilot operations then commercial ramp-up subject to due diligence",
    ],
    cta: { label: "Discuss refining plans", subject: "Gold Refining Enquiry" },
  },
  {
    id: "assay",
    title: "Assay & Testing",
    shortTitle: "Assay",
    tagline: "Certified results within 24 hours",
    description:
      "Fire assay and XRF for buyers, banks, and exporters. Results certified within 24 hours.",
    image: images.services.assay,
    highlights: [
      { label: "Methods", value: "Fire assay & XRF" },
      { label: "Standard", value: "ISO 11426" },
      { label: "Results", value: "Within 24h" },
    ],
    features: [
      "Fire assay (ISO 11426)",
      "XRF spectrometry",
      "Third-party verification",
      "Digital certificates",
    ],
    steps: [
      "Submit samples at our Kampala laboratory or collection centre",
      "Fire assay or XRF analysis performed by certified metallurgists",
      "Digital certificate issued for export, banking, or sale",
    ],
    cta: { label: "Book an assay", subject: "Assay & Testing Enquiry" },
  },
  {
    id: "export",
    title: "Export Services",
    shortTitle: "Export",
    tagline: "Clearance and export documents",
    description:
      "Bank of Uganda clearance and customs documents for a gold shipment. This covers metal bought from Diamond Capital Africa and metal the client already holds. Ask the shipping desk when you also want the lot moved.",
    image: images.services.export,
    highlights: [
      { label: "Clearance", value: "BoU where required" },
      { label: "Papers", value: "Customs file" },
      { label: "Metal", value: "Any client's lot" },
    ],
    features: [
      "Export documents for the route",
      "Bank of Uganda clearance where the shipment requires it",
      "Customs paperwork prepared with the shipment file",
      "Works with your forwarder or with the shipping desk",
    ],
    steps: [
      "Tell us the origin, destination, weight, and who owns the metal",
      "We set out the documents the route requires",
      "Clearance proceeds once the shipment file is agreed",
    ],
    cta: { label: "Start an export", subject: "Export Services" },
  },
  {
    id: "shipping",
    title: "Secure gold shipping",
    shortTitle: "Shipping",
    tagline: "Insured gold shipment for any client",
    description:
      "Ship gold you already hold, or gold you buy from Diamond Capital Africa. Kampala and Arua handle receiving, checks, and vaulting for export lots. Tell us where the metal is, where it needs to go, and the weight. The quote names the route, the insurance, and the point where risk passes. Air cargo from Uganda leaves through Entebbe.",
    image: images.services.export,
    highlights: [
      { label: "From", value: "Kampala / Entebbe" },
      { label: "Cover", value: "Insured freight" },
      { label: "Terms", value: "FOB, CIF, escorted" },
    ],
    features: [
      "Open to any client, including gold you already hold",
      "Quote before the metal moves",
      "Air cargo through Entebbe when the route leaves Uganda",
      "Export documents where the route requires them",
    ],
    steps: [
      "Send your company, the origin, the destination, and the weight",
      "We confirm the route, the insured value, and where risk passes",
      "The shipment moves after the contract and the file are agreed",
    ],
    deliveryOptions: [
      {
        name: "FOB Kampala",
        description:
          "Handover at the agreed Kampala point. You arrange the onward flight, or ask us to quote it.",
      },
      {
        name: "CIF Dubai",
        description:
          "We arrange freight and insurance to the agreed Dubai point. Destination clearance and duty stay with you unless the quote says otherwise.",
      },
      {
        name: "Escorted insured delivery",
        description:
          "For an agreed destination, the contract names the route, the escort, and the insurance.",
      },
    ],
    guide: {
      label: "Read the shipping guide",
      href: "/guides/buy-gold-export-and-transport",
    },
    cta: { label: "Request a shipping quote", subject: "Secure gold shipping" },
  },
  {
    id: "buyer-due-diligence",
    title: "Gold Supplier Due Diligence",
    shortTitle: "Due diligence",
    tagline: "Review a prospective gold seller before you commit",
    description:
      "For institutional and serious private buyers assessing a gold seller or supplier other than DCA, we can discuss a scoped review of the counterparty and proposed transaction. Depending on the agreed scope and available records, checks may cover company identity, representatives and authority, applicable licence information, source and lot documentation, assay records, and export, payment or delivery arrangements. DCA also sells gold; we disclose that commercial interest, and a review does not require you to buy from DCA.",
    image: images.services.dueDiligence,
    highlights: [
      { label: "For", value: "Gold buyers" },
      { label: "Focus", value: "Seller & deal checks" },
      { label: "Scope", value: "Agreed in advance" },
    ],
    features: [
      "Check the seller's company identity and registration against available official records",
      "Review representatives, authority, applicable licence information and stated source",
      "Compare lot, provenance, assay, export and transaction documents for gaps or inconsistencies",
      "Identify questions to verify with your own lawyer, bank, compliance adviser and independent assay provider",
    ],
    steps: [
      "Share the seller's country, proposed transaction and your questions; do not send sensitive documents before the review is scoped.",
      "Agree the scope, deliverable, confidentiality terms and commercial arrangements before engagement.",
      "We review the agreed documents and accessible records, noting what could and could not be independently verified.",
      "Use the findings alongside advice from your own legal, banking, assay and logistics providers before deciding.",
    ],
    cta: {
      label: "Ask about a supplier review",
      subject: "Gold Supplier Due Diligence",
    },
  },
];

export const operations = [
  {
    id: "refinery",
    title: "Proposed Processing Platform",
    location: "Kampala area (site selection subject to due diligence)",
    description:
      "Diamond Capital Africa is seeking strategic investment to establish a modern gold refinery, assay laboratory, secure receiving and vault infrastructure. Capacities and timelines are preliminary planning assumptions.",
    capacity: "50 kg/month planned initial",
    image: images.operations.refinery,
    imageAlt: "Assay laboratory testing gold purity samples",
  },
  {
    id: "centres",
    title: "Collection Centres",
    location: "Kampala & Arua",
    description:
      "Kampala and Arua handle receiving, checks, and vaulting for export lots, with documentation for the buyer.",
    capacity: "Kampala and Arua",
    image: images.operations.centres,
    imageAlt: "Gold handled at the Kampala and Arua offices",
  },
  {
    id: "supply-chain",
    title: "Supply Chain",
    location: "Mine to market",
    description:
      "DCA is building responsible-sourcing and chain-of-custody systems intended to link miner identification, assay results, transport logs, and export documentation in an auditable record.",
    capacity: "OECD-aligned goal",
    image: images.operations.supplyChain,
    imageAlt: "Gold bars prepared for institutional delivery",
  },
];

export const leadership = [
  {
    name: "Patrick Byaruhanga",
    role: "Chief Executive Officer",
    bio: "8 years in East African mining and commodities. Former adviser to the Uganda Chamber of Mines.",
  },
  {
    name: "Rebecca Nalwanga",
    role: "Chief Operations Officer",
    bio: "Metallurgical engineer focused on precious metals refining, fire assay, and refinery quality control.",
  },
  {
    name: "Samuel Kasozi",
    role: "Chief Financial Officer",
    bio: "Chartered accountant with 7 years in commodity finance, export settlements, and treasury.",
  },
  {
    name: "Mercy Atim",
    role: "Head of Sustainability",
    bio: "Leads ESG strategy, miner outreach, and OECD-aligned responsible sourcing programmes.",
  },
];

export const values = [
  {
    title: "Integrity",
    description: "Transparent pricing, honest assay, and ethical sourcing in every transaction.",
  },
  {
    title: "Excellence",
    description:
      "Institutional standards in dealing, documentation and the design of our proposed processing platform.",
  },
  {
    title: "Community",
    description: "Fair dealing with the communities where we operate.",
  },
  {
    title: "Compliance",
    description: "Full adherence to Ugandan law, AML regulations, and OECD Due Diligence Guidance.",
  },
];
