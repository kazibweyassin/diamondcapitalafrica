/** Buyer procedure, trust signals, and educational guides for institutional buyers. */

export const trustSignals = [
  {
    title: "Licensed principal, not a broker chain",
    body: "Diamond Capital Africa is a licensed gold dealer and exporter in Kampala. We coordinate assay-verified supply, not random social-media offerings.",
  },
  {
    title: "Assay verification",
    body: "Transactions are supported by fire-assay or equivalent purity documentation and chain-of-custody records buyers can review.",
  },
  {
    title: "Real export documentation",
    body: "Bank of Uganda clearance, customs paperwork, and OECD-aligned chain-of-custody records are prepared for legitimate cross-border settlement.",
  },
  {
    title: "Named contact and fixed address",
    body: "Deal with a named commercial contact at Plot 42, Nakasero Road, Kampala, not anonymous LinkedIn profiles or disposable email domains.",
  },
] as const;

export const prequalificationItems = [
  "Company name, registration jurisdiction, and role (importer, refiner, family office, trader)",
  "Intended volume range (spot vs rolling) and preferred bar formats (10 oz, 1 kg, 12.5 kg)",
  "Delivery preference: FOB Kampala, CIF Dubai, or escorted insured delivery",
  "Settlement currency (USD or EUR) and rough timeline",
  "Willingness to complete KYC before quote confirmation or site visit",
] as const;

export const buyerProcedureSteps = [
  {
    title: "Enquire with intent",
    body: "Contact Tim with volume, destination, and delivery preference. We respond within one business day. Cold emails with no KYC path or fake \"discount below spot\" offers are not our model.",
  },
  {
    title: "KYC and commercial fit",
    body: "Serious buyers provide basic corporate documents and proof of funds appropriate to the order size. We confirm we can supply product and documentation for your market before anyone travels.",
  },
  {
    title: "Quote on request",
    body: "Pricing is quote-based against live spot plus a transparent premium. We do not publish fake fixed online prices or \"CIF free shipping at a discount\" bait used in scams.",
  },
  {
    title: "Assay, vault, and documents",
    body: "Product is refined and fire-assay verified at our Kampala facility. Serial numbers, certificates, and export paperwork are prepared before release.",
  },
  {
    title: "Delivery and settlement",
    body: "Choose FOB Kampala vault collection, CIF Dubai freight and insurance arranged by us, or escorted insured delivery to agreed destinations. Settlement in USD or EUR on agreed terms.",
  },
] as const;

export const buyPaths: {
  title: string;
  pros: string;
  cons: string;
  highlight?: boolean;
}[] = [
  {
    title: "DIY on the ground alone",
    pros: "Lowest intermediation cost if everything works.",
    cons: "High operational, security, and counterparty risk without local licences, assay, and export experience.",
  },
  {
    title: "Wire a stranger from LinkedIn or email",
    pros: "Feels easy: send funds or bank instruments first.",
    cons: "Extremely high fraud risk. Passports, POF, and LCs are routinely abused. Not how we trade.",
  },
  {
    title: "Buy from a licensed Uganda refiner and exporter",
    pros: "Assay-backed bars, real facility, export docs, named counterparty, and delivery options that match institutional practice.",
    cons: "Requires KYC and commercial discipline. Quotes, not fantasy discounts.",
    highlight: true,
  },
];

export interface GuideCta {
  label: string;
  href: string;
  note?: string;
}

export interface BuyerGuide {
  slug: string;
  title: string;
  description: string;
  date: string;
  keywords: string[];
  sections: { heading: string; paragraphs: string[]; cta?: GuideCta }[];
  resources?: { label: string; href: string }[];
  ctaNote?: string;
  cta: GuideCta;
  secondaryCtas?: GuideCta[];
}

export const buyerGuides: BuyerGuide[] = [
  {
    slug: "buy-gold-export-and-transport",
    title: "How to buy gold from Uganda and move it",
    description:
      "For importers who want assay-verified gold from Kampala, and for freight, insurance, and secure-transport firms that can carry it. What the written offer includes, how FOB Kampala and CIF Dubai work, and what to send in the first message.",
    date: "2026-11-27",
    keywords: [
      "buy gold Uganda",
      "gold export Uganda",
      "gold transport Kampala",
      "secure gold shipment Uganda",
      "FOB Kampala gold",
      "CIF Dubai gold freight",
      "Entebbe gold export",
      "wholesale gold bars Uganda",
    ],
    sections: [
      {
        heading: "Who should read this",
        paragraphs: [
          "This guide is for buyers, for clients who already hold gold and need it moved, and for firms that carry, insure, or clear high-value cargo. A refiner, an importer, a trading house, or a company with metal of its own can ask for a shipment. You do not have to buy the gold from Diamond Capital Africa first.",
          "Send a buying enquiry if you want metal. Send a shipping enquiry if you want a lot moved. Send a transport enquiry if your company already operates a lane and wants the freight job. If you are offering gold for sale, this page is not the intake.",
        ],
      },
      {
        heading: "What a buyer can request",
        paragraphs: [
          "Diamond Capital Africa sells assay-verified fine gold from Kampala. Typical formats are 10 oz, 1 kg, and 12.5 kg bars where the lot allows. The written offer states the kilos available for that lot, the purity, the price, and the incoterm. Settlement is in US dollars. The price is quoted on request against the spot price. It is not a standing online catalogue, and it is not a discount below the market with freight thrown in.",
          "A useful first message names the company, the country, the monthly kilos, and the delivery: FOB Kampala, CIF Dubai, or escorted insured delivery. With those four facts, DCA can say whether a lot fits and can put the commercial terms in writing before anyone travels or pays.",
        ],
        cta: {
          label: "Request a written gold offer",
          href: "/contact?subject=Buy%20Gold",
        },
      },
      {
        heading: "How the purchase is agreed",
        paragraphs: [
          "The sequence is short. You enquire. DCA replies with a written offer for a specific lot. You complete KYC suited to the size of the order. Both sides sign. The assay certificate travels with that lot. Export clearance and customs documents are prepared where the shipment requires them. The metal is handed over on the incoterm in the contract.",
          "The contract is with Diamond Capital Africa, Plot 42, Nakasero Road, Kampala. The commercial contact is Tim. Payment instructions belong to that company and are confirmed in the contract, not in a later WhatsApp message from a new number.",
        ],
      },
      {
        heading: "Three ways the gold can move",
        paragraphs: [
          "FOB Kampala suits a buyer who already has a forwarder, an insurer, and a vault or refinery at the other end. DCA hands the lot over at the agreed Kampala point. From that point the buyer arranges collection, export uplift, insurance, and the flight. The contract names the exact place, the documents that must be present, and the moment risk and cost pass.",
          "CIF Dubai suits a Middle East importer or a re-export desk that wants DCA to arrange the freight and the insurance to an agreed Dubai point. CIF covers that agreed freight and insurance. It does not clear the gold into the UAE, and it does not pay the buyer's duty, VAT, or destination handling. Those stay with the buyer unless the contract says otherwise.",
          "Escorted insured delivery is for an agreed international destination where the buyer wants the route, the escort, and the insurance named in the contract. Air cargo from Uganda leaves through Entebbe. The offer names the destination, the insured value, and who books the carrier.",
        ],
      },
      {
        heading: "What has to be on the file before shipment",
        paragraphs: [
          "A serious shipment file has five things. The sale contract, with quantity, purity, price, currency, and incoterm. The assay for that lot, matched to the bar or lot identifiers. The export and customs papers the route requires, including Bank of Uganda clearance where it applies. The insurance placement: who buys it, what value it covers, and where cover starts and stops. The carrier instruction: who collects, from which address, to which flight or handover.",
          "Weight, purity, and serial or lot marks are checked against the offer before release. A photograph of a certificate is not the file. The buyer, the bank, and the carrier should each be able to match the same identifiers.",
        ],
      },
      {
        heading: "For firms that export, insure, or carry gold",
        paragraphs: [
          "Diamond Capital Africa buys the freight, the insurance, and the secure handling it needs for live buyer shipments. A useful introduction comes from a company that already operates the lane. Name the legal entity, the licences you hold, and the route you can actually run: Kampala or Entebbe to Dubai, Kampala or Entebbe to Europe, or secure movement inside Uganda from vault to aircraft.",
          "Say whether you handle high-value cargo, whether you can offer vault-to-aircraft or escorted uplift, and whether you can place all-risk cargo insurance on gold. Give a named operations contact, a company email, and the insurance limit you can discuss. DCA will reply when a buyer shipment fits that lane. The freight contract is separate from the metal sale. A carrier is not asked to advance the price of the gold.",
          "Capacity, a current licence, and a lane you have flown or trucked before are what matter. A general offer to \"help with gold\" and a personal mobile number is not enough to put a shipment on.",
        ],
        cta: {
          label: "Offer export or transport capacity",
          href: "/contact?subject=Gold%20export%20and%20transport",
        },
      },
      {
        heading: "What to send in the first message",
        paragraphs: [
          "Buyers: company name, country, monthly kilos, and FOB Kampala, CIF Dubai, or escorted insured delivery. Add the bar size you prefer if you have one, and the month you want the first lot. Leave passport copies, proof-of-funds files, and bank instruments out of the first email. Those come after the offer is scoped.",
          "Transport and insurance firms: legal name, country, the lane, the service (freight, escort, insurance, or customs), and a direct operations email. State the largest insured value you can discuss. Do not attach a rate card for a shipment that has no destination yet. A lane and a limit are enough for the first reply.",
        ],
      },
      {
        heading: "Offers that waste the week",
        paragraphs: [
          "A price far under the spot price, with CIF, insurance, and export tax supposedly included, is not a workable export. Freight, security, and insurance are real costs. They appear in the offer. They are not absorbed so that the metal can look cheap.",
          "Pause if someone asks the buyer to pay a travel ticket, a registration fee, or a release charge to a personal account. Pause if a forwarder cannot name the carrier, the handover address, or the insurer. Pause if bank details change in a chat message after the contract was signed. Diamond Capital Africa confirms payment instructions in the contract and through the published company contacts.",
        ],
      },
    ],
    resources: [
      {
        label: "ICC Incoterms rules",
        href: "https://iccwbo.org/business-solutions/incoterms-rules/",
      },
      {
        label: "OECD Due Diligence Guidance for Responsible Mineral Supply Chains",
        href: "https://www.oecd.org/en/publications/2016/04/oecd-due-diligence-guidance-for-responsible-supply-chains-of-minerals-from-conflict-affected-and-high-risk-areas_g1g65996.html",
      },
    ],
    ctaNote:
      "Buyers receive a written offer with quantity, purity, price, and incoterm. Freight, insurance, and secure-transport firms can introduce a lane they already operate. Diamond Capital Africa is a licensed gold dealer and exporter at Plot 42, Nakasero Road, Kampala.",
    cta: {
      label: "Buy gold",
      href: "/contact?subject=Buy%20Gold",
    },
    secondaryCtas: [
      {
        label: "Offer export or transport capacity",
        href: "/contact?subject=Gold%20export%20and%20transport",
        note: "For freight forwarders, insurers, secure carriers, and customs brokers. Name your lane and your insurance limit.",
      },
    ],
  },
  {
    slug: "cif-dubai-real-vs-scam",
    title: "Real CIF Dubai gold export vs CIF scams",
    description:
      "How legitimate CIF Dubai delivery from a licensed Uganda exporter differs from email and LinkedIn \"CIF gold\" scams. What buyers should demand before funds move.",
    date: "2026-07-08",
    keywords: [
      "CIF Dubai gold",
      "CIF gold scam",
      "gold export Dubai Uganda",
      "buy gold CIF Dubai",
      "licensed gold exporter Uganda",
    ],
    sections: [
      {
        heading: "Why \"CIF gold\" emails are usually scams",
        paragraphs: [
          "Scammers flood buyers with offers to ship gold CIF (cost, insurance, freight) to Dubai, Europe, or \"any airport\" at a deep discount to spot. They ask for deposits, tickets, letters of introduction, or bank instruments before anything real exists.",
          "A random seller cannot sensibly pre-pay taxes, security, insurance, and freight on multi-million-dollar metal to sell you below market. That economics story is the first red flag.",
        ],
      },
      {
        heading: "When CIF Dubai is real",
        paragraphs: [
          "CIF can be legitimate when the seller is a licensed principal with inventory access, export capacity, and proper licences. Diamond Capital Africa coordinates assay-verified gold supply from Kampala and can arrange freight and insurance to Dubai for institutional importers and re-export hubs.",
          "Real CIF is a logistics and documentation package on top of assay-verified product. It is not a free holiday for the seller, and it is not priced as \"spot minus fantasy.\" Quotes reflect spot, premium, duties where applicable, insurance, and freight.",
        ],
      },
      {
        heading: "How to tell real CIF from a scam",
        paragraphs: [
          "Check for a fixed corporate address, named contact, verifiable licence framing, and willingness to complete mutual KYC. Demand fire-assay certificates, serial numbers, and Bank of Uganda / customs export documentation before release of metal.",
          "Refuse to send passport scans, blank letters of introduction, or financial instruments to unknown parties. Legitimate exporters do not need you to \"sponsor\" their travel to deliver your gold.",
          "Prefer FOB Kampala or CIF Dubai structured by a known refiner over unsolicited social-media offers. If the only \"proof\" is a PDF and a WhatsApp number, walk away.",
        ],
      },
      {
        heading: "How Diamond Capital Africa handles Dubai-bound metal",
        paragraphs: [
          "Buyers enquire with volume and timeline. After KYC and commercial agreement, we prepare bars, assay certificates, and export clearance. For CIF Dubai we arrange insured freight to the agreed Dubai point; for experienced buyers, FOB Kampala vault collection remains available.",
          "Settlement terms are agreed in advance in USD (or EUR for other corridors). There is no public \"add to cart\" price, because bullion is quote-based.",
        ],
      },
    ],
    cta: {
      label: "Enquire about CIF Dubai export",
      href: "/contact?subject=Export%20Services",
    },
  },
  {
    slug: "buy-gold-uganda-refinery",
    title: "How to buy gold from a licensed Uganda dealer",
    description:
      "Step-by-step guide for institutional and serious private buyers: KYC, assay, bar formats, FOB Kampala, CIF Dubai, and Gold Savings for smaller physical accumulation.",
    date: "2026-07-08",
    keywords: [
      "buy gold Uganda dealer",
      "how to buy gold bars Uganda",
      "licensed gold dealer Kampala",
      "assay-verified gold Uganda",
      "FOB Kampala gold",
    ],
    sections: [
      {
        heading: "What you are buying",
        paragraphs: [
          "Diamond Capital Africa coordinates fire-assay verified fine gold supply from Kampala. Typical institutional formats include 10 oz, 1 kg, and 12.5 kg where available, with certificates. This is physical bullion supply, not mining shares or paper gold. DCA is also developing a proposed modern refinery and assay laboratory.",
        ],
      },
      {
        heading: "Who should buy this way",
        paragraphs: [
          "Institutional importers, Middle East and European traders, family offices, and professional bullion buyers who need documentation and chain of custody.",
        ],
      },
      {
        heading: "The practical steps",
        paragraphs: [
          "1. Contact us with intended volume, destination country, and delivery preference (FOB Kampala, CIF Dubai, or escorted insured delivery).",
          "2. Complete KYC: company details and proof of funds suited to the order. We do the same commercial diligence in reverse.",
          "3. Receive a quote: live spot reference plus premium and logistics where applicable.",
          "4. Confirm bar formats, settlement currency, and timeline.",
          "5. We allocate approved inventory, complete assay documentation, and prepare export documents.",
          "6. Delivery and settlement on the agreed Incoterms. Release of metal follows the commercial contract, not blind prepayment to a stranger.",
        ],
      },
      {
        heading: "Documents and compliance buyers should expect",
        paragraphs: [
          "Assay certificates, serial numbers where applicable, export permits, customs documentation, and OECD-aligned traceability records. European buyers should expect paperwork that supports due diligence reviews; Dubai buyers commonly use CIF or FOB structures around the re-export hub.",
          "We do not replace your own counsel or bank compliance. We supply product and documentation from a licensed Uganda operation so your side can complete legitimate import.",
        ],
      },
    ],
    cta: {
      label: "Start a buying enquiry",
      href: "/how-to-buy",
    },
  },
  {
    slug: "linkedin-gold-scams",
    title: "Spotting fake gold sale posts on LinkedIn",
    description:
      "How institutional buyers can recognise LinkedIn and social-media gold scams, and how a real licensed Uganda dealer behaves differently.",
    date: "2026-07-08",
    keywords: [
      "LinkedIn gold scam",
      "fake gold dealers LinkedIn",
      "gold fraud Africa",
      "how to spot gold scams",
      "legitimate gold dealer Uganda",
    ],
    sections: [
      {
        heading: "Why LinkedIn is a favourite channel for gold fraud",
        paragraphs: [
          "Social networks make it cheap to clone logos, invent \"refinery director\" titles, and message hundreds of buyers with photo-shopped bars and warehouse shots. Profiles are new, connections are bought, and the pitch is urgency plus discount.",
          "Real wholesale gold rarely starts with a cold InMail offering 50 kg at 8% below spot with \"ready to ship CIF tomorrow.\"",
        ],
      },
      {
        heading: "Red flags on fake sale posts",
        paragraphs: [
          "Stock photos of bars with no serial detail, recycled assay certificates, or SKRs that cannot be independently confirmed. Pressure to move to WhatsApp immediately and avoid video calls at a known facility.",
          "Requests that you pay \"export tax,\" \"security escort,\" or \"airport storage\" to a personal account before seeing product. Requests for your passport, blank invitation letters, or bank instruments \"only for show.\"",
          "Company websites younger than the claimed multi-decade history, no physical address you can verify, or names that closely mimic well-known firms.",
        ],
      },
      {
        heading: "What real dealers do instead",
        paragraphs: [
          "They publish a real address, named contacts, and a clear buying procedure. They ask for KYC because banks and regulators require it. Pricing is quote-based. Delivery terms are FOB, CIF, or insured escorted logistics with paperwork that matches the metal.",
          "They can explain their licence framing, assay method, and export path without rushing you into a deposit on a private number.",
        ],
      },
      {
        heading: "If you were approached about \"Uganda gold\" online",
        paragraphs: [
          "Do not send funds or documents to the cold contact. Independently open the corporate site of any company named, call the published number, and ask for the export desk. Compare the LinkedIn story with what the company actually offers.",
          "Diamond Capital Africa publishes how buying works, including FOB Kampala and CIF Dubai for real institutional orders. Start there, or contact Tim on the numbers listed on this website, not through a random profile that claims to \"represent\" us without introduction.",
        ],
      },
    ],
    cta: {
      label: "Read how buying works",
      href: "/how-to-buy",
    },
  },
  {
    slug: "gold-bullion-scams-africa",
    title: "Gold Bullion Scams in Africa: Red Flags and a Buyer Checklist",
    description:
      "A practical guide to fake gold offers, cloned dealer identities, forged documents, advance-fee traps and payment risks—with checks buyers and sellers can make before a transaction.",
    date: "2026-10-11",
    keywords: [
      "gold bullion scams Africa",
      "gold scams in Africa",
      "how to verify a gold buyer",
      "gold buyer due diligence",
      "gold assay certificate fraud",
      "gold transaction red flags",
    ],
    sections: [
      {
        heading: "First, be clear about what kind of gold is being offered",
        paragraphs: [
          "An offer described simply as “gold bullion” may refer to very different material. Ore or concentrate is not a finished bullion bar. Doré is an unrefined or partly refined product whose gold content and other metals must be established by assay and refining. Refined bars should be described by weight, fineness, producer and form; a stamp or certificate by itself does not prove that a particular bar is genuine or available.",
          "Ask whether the offer is for doré, refined bars, scrap or another form of gold-bearing material, and make sure the contract, assay, lot identifiers, photographs, export documents and delivery terms all describe the same material. Physical bullion is also different from a metal account, certificate or other financial exposure that does not give you possession of specific bars.",
        ],
      },
      {
        heading: "Common gold-offer and bullion scams to watch for",
        paragraphs: [
          "These are warning patterns in cross-border gold transactions, not a claim that every African country or dealer has the same risks. Rules, supply chains and reporting channels differ by jurisdiction. A red flag is a reason to pause and verify—not, on its own, proof that a person or company has committed fraud.",
          "Cloned companies and fake mandates: a fraudster copies a real dealer’s name, logo, licence or staff profile, or claims to represent a mine, refinery or government office without authority. Contact the company using details you independently find on its official website or registry—not only the phone number or email in the offer.",
          "Fictitious stock and recycled paperwork: stock photos, videos, assay reports, export permits and vault receipts can be copied or altered. Ask for evidence tied to the specific lot, then verify the issuer, licence and document reference directly through an independently sourced channel. Do not treat a PDF, bar photo, video call or certificate as proof of ownership, availability or export permission.",
          "Advance-fee and release-fee demands: a contact may ask for money for a “tax”, registration, refinery slot, assay, export clearance, security escort, insurance or airport release before the transaction is verified. Some legitimate transactions do have costs. Verify each charge, its legal or contractual basis, the payee and the official invoice with the named authority or service provider; be especially cautious of personal accounts, changing beneficiaries and pressure to pay immediately.",
          "Under-market or guaranteed-return pitches: unusually cheap metal, fixed high returns, “risk-free” profits or a deadline to secure a large allocation are pressure tactics. Recalculate the economics using a current independent spot reference, realistic premiums, assay, taxes and logistics, and get the full written terms reviewed before committing.",
          "Fake payment evidence and buyer impersonation: screenshots, forged bank messages, purported SWIFT confirmations or letters of credit can be fabricated. Confirm payment status directly with your own bank through known contacts; do not release metal or title based on a screenshot, forwarded email or a contact supplied by the counterparty.",
          "Material substitution or non-delivery: a small sample or displayed bar may not represent the shipment, and an assay document may not relate to the lot you receive. Agree in advance on independent sampling, an acceptable assay facility, lot identification, chain of custody, inspection rights, delivery point and what happens if weight or fineness differs.",
        ],
      },
      {
        heading: "A practical due-diligence checklist before funds or metal move",
        paragraphs: [
          "Verify the legal entity, registration number, physical business address, directors or beneficial owners, authorised signatory and the person’s authority to offer or purchase the material. Check relevant licences in the jurisdiction and for the specific role—dealer, exporter, refiner or other activity—using official registers where available. A licence for one activity or company is not proof of authority for every transaction.",
          "Map the transaction: who owns the gold, where it is now, what form it is in, how it was sourced, who will assay it, who exports it, who insures it, who pays whom and when, and which party bears each risk. Trace each answer to a named party and a document or independent confirmation. Look for inconsistent company names, weights, purity, lot numbers, dates, ports, bank beneficiaries or routes.",
          "Use a mutually agreed independent assay and secure inspection process. Have your own bank confirm payment and trade-finance arrangements. Verify shipping, insurance, customs and export requirements with the named providers and relevant authorities. Have qualified legal and compliance advisers review the contract and the rules in every country involved.",
          "Do not send blank signed documents, passport copies, proof-of-funds material or bank instruments to an unverified contact. Share sensitive records only when necessary, through a secure channel, with a verified counterparty and under agreed privacy and confidentiality terms. If anyone demands secrecy, bypasses normal controls or changes payment details at the last moment, pause and independently re-confirm.",
        ],
      },
      {
        heading: "If you are buying from a seller other than DCA",
        paragraphs: [
          "A buyer should verify the seller’s company and representatives, confirm their authority and relevant licence, establish who owns the gold and how it was sourced, and match lot identifiers across provenance, assay, export and transaction documents. Agree independent sampling and inspection, confirm payment and delivery arrangements directly with your bank and named providers, and make title transfer and remedies explicit in the contract. A seller’s website, claimed mine or refinery relationship, licence copy or assay certificate is not by itself proof that the offered lot exists, is lawfully sourced or matches the documents.",
          "Diamond Capital Africa can discuss a scoped review of a prospective gold seller or supplier and the proposed transaction. DCA also sells gold, so we disclose that commercial interest; requesting a review does not require you to buy from DCA. Scope and deliverables must be agreed before sensitive documents are shared. This support is not a legal opinion, assay, bank confirmation, regulatory approval, independent certification or guarantee of authenticity, payment, performance or safety. Use your own lawyer, bank, compliance adviser and independent assay or logistics providers for decisions within their expertise.",
        ],
      },
      {
        heading: "What to do if an offer looks suspicious",
        paragraphs: [
          "Pause the transaction. Preserve the original messages, email headers, contracts, payment instructions, account details and document files. Do not confront a suspected fraudster with sensitive evidence or send more money to recover an earlier payment. Contact your bank promptly if funds or financial details were shared, and report the matter to the relevant police, financial-intelligence or mining regulator in the country involved. Procedures differ by jurisdiction.",
          "This guide is general education, not legal, investment, banking or assay advice. Gold-trade licensing, export rules and remedies vary by country and change over time. Confirm current requirements with the competent authority and qualified advisers before acting.",
        ],
      },
    ],
    resources: [
      {
        label: "Uganda Mining Cadastre: active mineral dealer and refining licences",
        href: "https://dgsmportal.minerals.go.ug/site/CustomHtml.aspx?PageID=52f595a4-c713-4809-9e33-89e0a2ac6ea5",
      },
      {
        label: "OECD Due Diligence Guidance for Responsible Mineral Supply Chains",
        href: "https://www.oecd.org/en/publications/2016/04/oecd-due-diligence-guidance-for-responsible-supply-chains-of-minerals-from-conflict-affected-and-high-risk-areas_g1g65996.html",
      },
      {
        label: "FATF/APG report: money-laundering risks and vulnerabilities associated with gold",
        href: "https://www.fatf-gafi.org/en/publications/Methodsandtrends/Ml-tf-risks-and-vulnerabilities-gold.html",
      },
      {
        label: "US FTC consumer alert: requests to buy and hand over gold bars",
        href: "https://consumer.ftc.gov/consumer-alerts/2025/07/real-government-agents-arent-asking-you-buy-and-deliver-gold-bars",
      },
    ],
    ctaNote:
      "Buying gold from another supplier? We can help you review the seller and transaction.",
    cta: {
      label: "Ask about supplier due diligence",
      href: "/services#buyer-due-diligence",
    },
  },
  {
    slug: "verify-uganda-gold-dealer-licence",
    title: "How to Verify a Uganda Gold Dealer Licence: A Step-by-Step Buyer Guide",
    description:
      "A practical checklist for confirming that a Uganda gold dealer or exporter is properly licensed: what to ask for, how to check it independently, and the licence red flags that should stop a deal.",
    date: "2026-10-13",
    keywords: [
      "verify gold dealer licence Uganda",
      "Uganda mineral dealer licence",
      "licensed gold dealer Uganda",
      "how to check gold dealer is legitimate",
      "Uganda gold export licence",
      "Uganda Mining Cadastre licence check",
      "gold dealer due diligence Uganda",
    ],
    sections: [
      {
        heading: "Why a licence check comes before everything else",
        paragraphs: [
          "In cross-border gold deals, a licence is often the first document a seller shows and the first one a fraudster copies. A licence copy sent as a PDF or photo proves very little on its own. What matters is whether the licence is real, current, held by the same legal entity you are contracting with, and valid for the activity being offered.",
          "This guide explains how to check those points independently. It is general information about the verification process. Licensing categories, requirements and procedures are set by Ugandan authorities and can change, so confirm current rules with the competent authority and your own advisers before acting.",
        ],
      },
      {
        heading: "Step 1: Ask for the right documents, in the right way",
        paragraphs: [
          "Ask the seller for the full legal name of the company, its registration details, its physical address, and a copy of each licence it relies on, showing the licence type, number, holder, issue date and expiry date. Ask which licence covers which activity in your transaction, for example buying, dealing, refining or exporting.",
          "Treat the copy as a lead to verify, not as proof. A genuine seller will expect you to check it and will not object to independent confirmation.",
        ],
      },
      {
        heading: "Step 2: Check the licence against an official source",
        paragraphs: [
          "Do not rely on contact details printed on the document or supplied by the seller. Find the competent authority through its official website or published channels and use those details to confirm the licence. Uganda publishes mineral licence information through its Mining Cadastre, and the active dealer and refining licence list is a useful starting point for cross-checking a name and licence number.",
          "Compare each detail: the exact company name, the licence number, the licence type, the status and the expiry date. If the register does not show the licence, shows a different holder, or shows it as expired or inactive, pause and ask the seller to explain in writing. A register that is incomplete or temporarily unavailable is not proof either way, so ask the authority to confirm directly.",
        ],
      },
      {
        heading: "Step 3: Match the licence to the legal entity and the activity",
        paragraphs: [
          "The company that holds the licence must be the same legal entity that signs the contract, issues the invoice and receives or sends payment. A licence held by a sister company, a \"partner\", an agent or an individual does not automatically cover the party in front of you.",
          "Also check that the licence type fits the activity. A licence for one activity, such as mining or buying from small-scale miners, is not automatically authority to refine, export or sell refined bars. Ask in writing which licences and permits apply to your specific shipment, and confirm export requirements with the relevant authorities and your customs or logistics provider.",
        ],
      },
      {
        heading: "Step 4: Verify the company and the people",
        paragraphs: [
          "Confirm the company's registration with the national business registry, and check its directors or beneficial owners, registered address and signatory authority. Visit or arrange an inspection of the stated business premises where practical, or use a verified local agent.",
          "Check that the person you are speaking to is actually authorised to act for the company. Call the company on a number you found independently and ask for that person by name. Cloned identities and fake mandates are common, so a matching name on a licence is not enough if the contact is not who they claim to be.",
        ],
      },
      {
        heading: "Licence red flags that should stop the deal",
        paragraphs: [
          "Pause and verify further if you see any of the following: a licence shown only as a photo or low-quality scan; a name that is similar to, but not exactly the same as, the contracting company; an expired or \"renewal pending\" licence presented as current; a licence number that does not appear on any official source; a seller who relies on a third party's licence; pressure to skip checks because \"the buyer is waiting\"; or reluctance to let you contact the authority.",
          "A red flag is a reason to verify, not proof of fraud. But no commercial promise is worth sending money or documents before the licence and the entity are confirmed.",
        ],
        cta: {
          label: "Have an offer you are unsure about? Ask us to review it",
          href: "/contact?subject=Seller%20Licence%20Review",
        },
      },
      {
        heading: "A licence is necessary, not sufficient",
        paragraphs: [
          "A valid licence does not prove that a particular lot exists, is lawfully sourced, or matches the paperwork. After the licence check, still confirm provenance and chain of custody, agree independent sampling and assay, match lot identifiers across documents, confirm payment instructions directly with your own bank, and have your lawyer and compliance team review the contract.",
          "Responsible-sourcing frameworks such as the OECD Due Diligence Guidance expect buyers to assess the supply chain, not just the seller's paperwork.",
        ],
      },
      {
        heading: "How Diamond Capital Africa's licensing can be checked",
        paragraphs: [
          "Diamond Capital Africa is a licensed gold dealer and exporter based at Plot 42, Nakasero Road, Kampala. We encourage buyers to confirm a dealer's licence details with the authority directly rather than rely on any website.",
          "DCA's refinery and assay laboratory are in development and are not operating production facilities. Buyers should treat any seller's claim of in-house refining, including ours, as something to verify against documents and an inspection. If you are considering a seller other than DCA, we can discuss a scoped review of the seller and the proposed transaction. DCA also sells gold, so we disclose that commercial interest, and a review does not require you to buy from us. It is not a legal opinion, assay, bank confirmation, regulatory approval or guarantee.",
        ],
        cta: {
          label: "Enquire about buying from DCA",
          href: "/contact?subject=Buy%20Gold",
        },
      },
    ],
    resources: [
      {
        label: "Uganda Mining Cadastre: active mineral dealer and refining licences",
        href: "https://dgsmportal.minerals.go.ug/site/CustomHtml.aspx?PageID=52f595a4-c713-4809-9e33-89e0a2ac6ea5",
      },
      {
        label: "OECD Due Diligence Guidance for Responsible Mineral Supply Chains",
        href: "https://www.oecd.org/en/publications/2016/04/oecd-due-diligence-guidance-for-responsible-supply-chains-of-minerals-from-conflict-affected-and-high-risk-areas_g1g65996.html",
      },
      {
        label: "FATF/APG report: money-laundering risks and vulnerabilities associated with gold",
        href: "https://www.fatf-gafi.org/en/publications/Methodsandtrends/Ml-tf-risks-and-vulnerabilities-gold.html",
      },
    ],
    ctaNote:
      "Considering a gold offer and not sure the seller is real? Send us the seller's name, licence copy and the offer. We will tell you what we can review and what it covers, before you share anything sensitive or send money.",
    cta: {
      label: "Request a seller licence review",
      href: "/contact?subject=Seller%20Licence%20Review",
    },
    secondaryCtas: [
      {
        label: "Buying gold from DCA? Start the buyer process",
        href: "/how-to-buy",
        note: "KYC, quote, assay, export documents and delivery, step by step.",
      },
      {
        label: "WhatsApp Tim",
        href: "https://wa.me/256791462554?text=Hello%2C%20I%20read%20your%20licence%20verification%20guide%20and%20would%20like%20to%20enquire.",
        note: "Fastest for a quick question. Use the number published on this website only.",
      },
    ],
  },
  {
    slug: "gold-price-per-gram-uganda",
    title: "Gold Price per Gram in Uganda Today: How It Is Calculated",
    description:
      "See today's gold price per gram in Uganda and learn how it is worked out from the international spot price, the dollar rate and a dealer's premium, so you know what a fair price looks like before you buy.",
    date: "2026-10-13",
    keywords: [
      "gold price per gram Uganda",
      "gold price today Uganda",
      "gold price UGX per gram",
      "how much is a gram of gold in Uganda",
      "gold rate Kampala",
      "buy gold per gram Uganda",
    ],
    sections: [
      {
        heading: "Today's gold price in Uganda",
        paragraphs: [
          "The live prices at the top of this page show the international gold spot price in US dollars per ounce, the UGX to USD exchange rate, and the Diamond Capital Africa rate in US dollars per gram. They refresh as the market moves, because gold is priced all day on global markets and changes minute to minute.",
          "The price you pay for physical gold is not the spot price alone. It is the spot price converted to grams and shillings, plus a dealer premium that covers refining, assay, handling, security and the dealer's margin. The sections below show you how to check this yourself.",
        ],
      },
      {
        heading: "How to turn the spot price into a price per gram",
        paragraphs: [
          "Gold is quoted internationally per troy ounce, and one troy ounce is 31.1035 grams. To get the price per gram in US dollars, divide the ounce price by 31.1035. To get shillings, multiply by the UGX to USD rate.",
          "Illustrative example only, not a current price: if spot were US$2,000 per ounce, one gram of pure gold would be about US$64.30 (2,000 divided by 31.1035). At an exchange rate of 3,700 shillings per dollar, that is about UGX 237,900 per gram, before any premium.",
        ],
      },
      {
        heading: "Why dealer prices differ from the spot price",
        paragraphs: [
          "Retail gold usually costs more than spot, and the same gram can be priced differently by different dealers. The difference comes from the premium, which depends on the form of the gold (a small bar usually carries a higher premium per gram than a large one), the cost of verifying purity, storage and security, and the dealer's margin.",
          "A dealer should be able to show you how the quote is built: the spot reference, the exchange rate used, the premium and any fees. Be cautious of anyone who cannot explain the price, or whose price is far below the spot price. Real gold does not sell well under market, and unusually cheap offers are a common scam signal.",
        ],
      },
      {
        heading: "Pure gold, carats and why purity changes the price",
        paragraphs: [
          "The spot price is for pure gold. Gold bars sold by licensed dealers are typically near-pure (24 carat, around 99.9% fine). Jewellery is often 18 carat (75% gold), 14 carat (about 58%) or lower, so a gram of jewellery contains less than a gram of gold and is priced accordingly.",
          "To compare offers fairly, always ask for the fineness of the gold, the weight in grams, and a testing or assay document that matches the item you are buying.",
        ],
      },
      {
        heading: "How to buy gold by the gram",
        paragraphs: [
          "If you want to start small, Diamond Capital Africa's Gold Savings lets you buy physical, assay-verified fine gold by the gram from US$20, paid in USDT. You enter an amount, receive payment instructions with a 24-hour price lock, submit proof of payment, and the grams are credited to you. You can collect physical gold in person from 20 g at our Kampala or Arua centres with a valid ID.",
          "Gold Savings is physical bullion, not mining shares and not paper gold. Gold prices go up and down, gold does not earn interest, and you should only buy an amount you are comfortable holding through price swings. Read the full terms before you pay.",
        ],
        cta: {
          label: "Start with Gold Savings",
          href: "/gold-savings",
        },
      },
      {
        heading: "Before you pay any dealer",
        paragraphs: [
          "Check that the dealer is licensed, that the licence is current and held by the company you are paying, and that payment instructions come from the company's official website, not from a message or a personal account. Our guide on how to verify a Uganda gold dealer licence walks through each step.",
          "Prices on this page are for general information and are not an offer or a quote. Actual prices depend on the time of purchase, the form of gold and the agreed terms.",
        ],
      },
    ],
    resources: [
      {
        label: "Uganda Mining Cadastre: active mineral dealer and refining licences",
        href: "https://dgsmportal.minerals.go.ug/site/CustomHtml.aspx?PageID=52f595a4-c713-4809-9e33-89e0a2ac6ea5",
      },
    ],
    ctaNote:
      "Have a question about buying your first gold? Message us and we will explain how it works. No pressure and no minimum conversation.",
    cta: {
      label: "Ask a question about buying gold",
      href: "/contact?subject=Individual%20Gold%20Buying%20Question",
    },
    secondaryCtas: [
      {
        label: "WhatsApp us",
        href: "https://wa.me/256791462554?text=Hello%2C%20I%20am%20new%20to%20buying%20gold%20and%20have%20a%20question.",
        note: "Quick answers for first-time buyers.",
      },
    ],
  },
  {
    slug: "how-to-buy-gold-uganda-beginners",
    title: "How to Buy Gold in Uganda: A Beginner's Guide",
    description:
      "New to buying gold? This guide explains the ways to own gold in Uganda, how pricing and purity work, what to check before you pay, the risks, and how to start with a small amount.",
    date: "2026-10-13",
    keywords: [
      "how to buy gold in Uganda",
      "buy gold Uganda beginners",
      "start buying gold",
      "buy physical gold Uganda",
      "gold bars Uganda for individuals",
      "gold savings Uganda",
      "is gold a good investment Uganda",
    ],
    sections: [
      {
        heading: "Why people buy gold",
        paragraphs: [
          "People buy gold to hold value over the long term, to spread their savings across more than one kind of asset, and as protection when currencies lose purchasing power. Gold has been used as a store of value for thousands of years and is accepted around the world.",
          "Gold is not a guaranteed profit. Its price rises and falls, it does not pay interest or dividends, and you may pay a premium when you buy and receive less than that when you sell. It suits people who can leave the money untouched for years. This guide is general education, not financial advice, so consider your own situation and speak to a qualified adviser for big decisions.",
        ],
      },
      {
        heading: "The main ways to own gold",
        paragraphs: [
          "Physical gold bars and coins: you own metal that you can hold. Bars carry a lower premium per gram as they get bigger, and you need a safe way to store them.",
          "Gold jewellery: widely available, but you pay for design and labour on top of the gold, and the purity is lower than bullion, so it is usually a weak way to save and a harder one to resell at a fair price.",
          "Gold savings programmes: you buy small amounts of physical gold over time. For example, Diamond Capital Africa's Gold Savings starts from US$20 and credits grams of assay-verified gold that you can collect in person from 20 g.",
          "Paper or digital gold, such as certificates, accounts or funds: you hold a claim rather than the metal itself, which adds counterparty risk. Be sure you know what you actually own and who is responsible for it.",
        ],
      },
      {
        heading: "How pricing works, in simple terms",
        paragraphs: [
          "Gold is priced worldwide in US dollars per troy ounce, and one ounce is 31.1035 grams. Dealers convert that to grams and shillings and add a premium for refining, testing, handling and their margin. Our page on the gold price per gram in Uganda shows the calculation step by step.",
          "Always ask for the price in writing, showing the spot reference, exchange rate, premium and any fees, so you can see exactly what you are paying for.",
        ],
      },
      {
        heading: "Purity, weight and proof",
        paragraphs: [
          "Check three things on any purchase: the weight in grams, the purity (fineness, for example 99.9% or 24 carat), and the proof that backs both up, such as an assay certificate or a clearly marked bar from a recognised producer. A certificate on its own does not prove the item in front of you is genuine, so ask how the dealer verifies it and whether you can have it tested.",
          "Keep every receipt, certificate and message about the purchase. You will need them if you ever resell or if something goes wrong.",
        ],
      },
      {
        heading: "How to start safely, step by step",
        paragraphs: [
          "1. Decide how much you can leave invested for several years. Start small.",
          "2. Choose a licensed dealer and verify the licence yourself. Our guide on how to verify a Uganda gold dealer licence shows how.",
          "3. Ask for the full price breakdown and the purity and weight in writing.",
          "4. Pay only through the payment details published on the dealer's official website, never to a personal account or a number sent in a message.",
          "5. Keep your records, and confirm how and where you can collect or store your gold.",
        ],
        cta: {
          label: "See how Gold Savings works",
          href: "/gold-savings",
        },
      },
      {
        heading: "Storing your gold safely",
        paragraphs: [
          "Decide before you buy where the gold will be kept. Options include a secure vault or safe deposit service, a quality home safe, or leaving small amounts credited with a dealer until you reach a collection amount. Each has risks, such as theft, loss or the dealer's own failure, so choose one you trust and understand, and consider insurance for larger amounts.",
          "Do not tell people how much gold you hold, and be wary of anyone who asks.",
        ],
      },
      {
        heading: "Scams that target first-time buyers",
        paragraphs: [
          "Be careful with offers of gold well below the market price, pressure to pay quickly, requests to send money to a personal mobile money or bank account, and strangers who contact you first by message or social media. A genuine dealer lets you verify them, explains the price, and does not rush you.",
          "If you are unsure, pause and ask questions. Our guide on gold bullion scams in Africa explains the most common tricks and how to check an offer.",
        ],
      },
    ],
    resources: [
      {
        label: "Uganda Mining Cadastre: active mineral dealer and refining licences",
        href: "https://dgsmportal.minerals.go.ug/site/CustomHtml.aspx?PageID=52f595a4-c713-4809-9e33-89e0a2ac6ea5",
      },
      {
        label: "US FTC consumer alert: requests to buy and hand over gold bars",
        href: "https://consumer.ftc.gov/consumer-alerts/2025/07/real-government-agents-arent-asking-you-buy-and-deliver-gold-bars",
      },
    ],
    ctaNote:
      "Ready to start small? Gold Savings lets you buy physical gold by the gram from US$20, with a 24-hour price lock.",
    cta: {
      label: "Start buying gold from $20",
      href: "/gold-savings",
    },
    secondaryCtas: [
      {
        label: "Ask us a question first",
        href: "/contact?subject=Individual%20Gold%20Buying%20Question",
        note: "Plain answers for first-time buyers.",
      },
      {
        label: "WhatsApp us",
        href: "https://wa.me/256791462554?text=Hello%2C%20I%20am%20new%20to%20buying%20gold%20and%20have%20a%20question.",
      },
    ],
  },
  {
    slug: "uganda-gold-export-documents",
    title: "What documents are needed to export gold from Uganda?",
    description:
      "A practical checklist for buyers and sellers: identity, assay, commercial, customs and transport documents to discuss before a Uganda gold export transaction.",
    date: "2026-11-04",
    keywords: [
      "Uganda gold export documents",
      "gold export paperwork Uganda",
      "Uganda gold customs documents",
      "gold export checklist",
      "buy gold Uganda documents",
    ],
    sections: [
      {
        heading: "Start with the parties and the transaction",
        paragraphs: [
          "Before discussing shipment, identify the legal seller, buyer, delivery destination, quantity, purity, price basis and agreed delivery term. The names on the quote, contract, invoice, payment instructions and export paperwork should match the parties actually trading.",
          "A WhatsApp message or a polished PDF is not a substitute for a contract. Ask who is responsible for assay, export clearance, freight, insurance, import clearance and taxes in the destination country.",
        ],
      },
      {
        heading: "Product and assay documents",
        paragraphs: [
          "Ask for product information that can be checked against the metal: weight, fineness, bar or lot identifiers, assay method, assay date and the laboratory or facility responsible. The final documents should identify the same lot that is inspected and shipped.",
          "Do not treat a certificate alone as proof that metal exists. Confirm the inspection process, the location of the metal and whether an independent assay or buyer inspection is available before settlement.",
        ],
      },
      {
        heading: "Commercial and export documents",
        paragraphs: [
          "A legitimate transaction normally requires commercial documents such as a signed quotation or contract, commercial invoice, packing or bar list, and agreed payment terms. Export and customs documents depend on the shipment and the authorities involved, so the exporter should explain which approvals and declarations apply.",
          "For a Uganda-origin shipment, ask how the exporter will handle applicable mineral, customs, foreign-exchange and destination-import requirements. A responsible counterparty does not promise that taxes, licences or clearance can simply be skipped.",
        ],
      },
      {
        heading: "Before you pay or travel",
        paragraphs: [
          "Verify the seller's legal identity, address, licence position and bank details independently. Payment instructions should come from the verified company and should not change at the last minute to a personal account or an unrelated third party.",
          "Use a written checklist and keep copies of the documents you reviewed. If the seller refuses reasonable KYC, rushes you to send a deposit, or cannot explain who issues each document, pause the transaction.",
        ],
      },
    ],
    resources: [
      {
        label: "Uganda Mining Cadastre: active mineral dealer and refining licences",
        href: "https://dgsmportal.minerals.go.ug/site/CustomHtml.aspx?PageID=52f595a4-c713-4809-9e33-89e0a2ac6ea5",
      },
    ],
    ctaNote:
      "Document requirements vary by product, route and destination. Confirm the current requirements with the exporter, customs authorities and a qualified adviser.",
    cta: {
      label: "Ask about export documentation",
      href: "/contact?subject=Export%20Services",
    },
  },
  {
    slug: "gold-assay-how-buyers-verify-purity",
    title: "Gold assay explained: how buyers verify purity before payment",
    description:
      "Learn what an assay proves, how sampling and testing work, and what private buyers should check before relying on a gold purity certificate.",
    date: "2026-11-04",
    keywords: [
      "gold assay explained",
      "how to verify gold purity",
      "gold purity certificate",
      "fire assay gold buying",
      "gold testing before payment",
    ],
    sections: [
      {
        heading: "What an assay tells you",
        paragraphs: [
          "An assay estimates the precious-metal content of a representative sample. In a gold transaction, the result may be expressed as fineness, karat or percentage, together with the tested weight and identifying details for the sample or lot.",
          "An assay is evidence about the tested material. It is not automatically proof that an online seller owns the metal, that the whole shipment matches one sample, or that a certificate has not been altered.",
        ],
      },
      {
        heading: "Common testing methods",
        paragraphs: [
          "Fire assay is a laboratory method used to determine precious-metal content from a prepared sample. X-ray fluorescence can provide fast, non-destructive screening, but readings can be affected by surface composition, plating, shape and calibration.",
          "For higher-value purchases, ask which method was used, who performed it, when it was performed and whether the buyer can arrange an independent check. A screening result and a final settlement assay should not be confused.",
        ],
      },
      {
        heading: "What to compare on the certificate",
        paragraphs: [
          "Compare the certificate with the physical lot: seller and laboratory names, date, sample or bar identifier, gross and fine weight, fineness, signatures or verification features and the description of the material tested. Inconsistencies are a reason to stop and ask questions.",
          "A photograph of a certificate is easy to copy. Contact a laboratory or issuer through independently sourced contact details, not only the phone number printed on a document sent by the seller.",
        ],
      },
      {
        heading: "Assay is only one part of due diligence",
        paragraphs: [
          "A purity result does not replace checks on title, origin, responsible sourcing, export permissions, sanctions, payment instructions or delivery risk. Buyers should review the counterparty and the transaction as a whole.",
          "Never release a large payment solely because a seller sends a certificate or video. Agree in writing when sampling, independent inspection, final assay and settlement occur.",
        ],
      },
    ],
    resources: [
      {
        label: "OECD Due Diligence Guidance for Responsible Supply Chains",
        href: "https://www.oecd.org/corporate/mne/mining.htm",
      },
    ],
    ctaNote:
      "The right testing process depends on the product and transaction value. Agree the assay and inspection process before funds move.",
    cta: {
      label: "Discuss an assay-backed purchase",
      href: "/contact?subject=Buy%20Gold",
    },
  },
  {
    slug: "fob-kampala-vs-cif-dubai",
    title: "FOB Kampala vs CIF Dubai: which gold delivery term fits?",
    description:
      "Understand the practical difference between FOB Kampala and CIF Dubai, including logistics, insurance, risk, documents and the questions buyers should ask.",
    date: "2026-11-04",
    keywords: [
      "FOB Kampala gold",
      "CIF Dubai gold",
      "gold delivery terms",
      "Uganda gold export Dubai",
      "gold shipping insurance",
    ],
    sections: [
      {
        heading: "FOB Kampala in plain language",
        paragraphs: [
          "With an FOB Kampala arrangement, the buyer generally takes responsibility for the agreed collection and onward logistics from the named Kampala handover point. The contract must define the exact place, documents, inspection, insurance and point at which risk and cost transfer.",
          "FOB can suit an experienced buyer with a trusted freight forwarder, insurance provider, vault or refinery relationship. It can also provide more direct control over onward transport, but the buyer must coordinate those responsibilities properly.",
        ],
      },
      {
        heading: "CIF Dubai in plain language",
        paragraphs: [
          "With CIF Dubai, the seller arranges the agreed freight and insurance to the named destination or delivery point, subject to the contract and applicable trade-term rules. The buyer still needs to understand import clearance, duties, taxes, destination handling and when risk transfers.",
          "CIF is not the same as free delivery or guaranteed customs clearance. A serious quote should state the destination, what insurance covers, which documents are supplied and which destination costs remain with the buyer.",
        ],
      },
      {
        heading: "Questions to settle before choosing",
        paragraphs: [
          "Ask who selects the carrier, who pays for security and insurance, what the insured value is, where inspection occurs, who handles export and import clearance, and which party bears delay, loss or damage risk at each stage.",
          "Also agree the assay point, settlement trigger, currency, bar or lot identifiers and the process for resolving a weight or purity difference. These details matter more than the label FOB or CIF by itself.",
        ],
      },
      {
        heading: "Avoid delivery-term scams",
        paragraphs: [
          "Be cautious when a stranger promises CIF delivery at a price far below the market and asks for a travel fee, registration charge, ticket payment or personal-account deposit. Real logistics costs and responsibilities are explained in a contract and supported by verifiable counterparties.",
          "Compare the offer with the official contact details on the seller's website. Do not rely on a broker's changed bank details or a social-media profile that cannot be connected to the legal seller.",
        ],
      },
    ],
    ctaNote:
      "Delivery terms must be adapted to the route and destination. Confirm the commercial, customs and insurance details before signing.",
    cta: {
      label: "Discuss FOB Kampala or CIF Dubai",
      href: "/contact?subject=Export%20Services",
    },
  },
  {
    slug: "how-to-spot-fake-gold-bars",
    title: "How to spot fake gold bars and misleading certificates",
    description:
      "A practical first-time buyer checklist for detecting plated bars, copied certificates, unusual payment requests and other warning signs before buying gold.",
    date: "2026-11-04",
    keywords: [
      "how to spot fake gold bars",
      "fake gold certificate",
      "gold bar buying scams",
      "verify gold bar authenticity",
      "gold buying warning signs",
    ],
    sections: [
      {
        heading: "Start with the seller, not the bar",
        paragraphs: [
          "A genuine-looking bar can still be offered by a fraudulent seller. Begin by checking the legal company, physical address, licence position, named contact and whether the payment account belongs to that company.",
          "Be especially careful with unsolicited social-media offers, pressure to act immediately, discounts far below the market, and requests to pay a personal account, release fee or travel expense.",
        ],
      },
      {
        heading: "Check the bar and its identifiers",
        paragraphs: [
          "Record the refiner or manufacturer, serial number, stated weight, fineness, dimensions and packaging condition. Compare those details with independent information from the manufacturer where possible, but do not assume a serial number alone proves authenticity.",
          "Visual checks, magnets and inexpensive electronic testers can help identify obvious problems, but they are not a complete authentication method. Plating, tungsten cores, altered packaging and surface-only tests can defeat casual checks.",
        ],
      },
      {
        heading: "Treat certificates as supporting evidence",
        paragraphs: [
          "A certificate should match the bar or lot and identify the issuer, date, test method, weight and purity. Contact the issuer using independently found details and ask whether the document format and reference can be verified.",
          "Do not send a large payment because a seller provides a certificate photo, a warehouse video or a claimed refinery licence. Arrange an independent inspection or assay with a qualified facility before final settlement.",
        ],
      },
      {
        heading: "A safer buying sequence",
        paragraphs: [
          "Verify the seller, agree the product and price basis in writing, inspect or independently assay the metal, confirm the export and delivery documents, and pay only according to the agreed settlement process. Keep a complete record of the people and companies involved.",
          "If any stage cannot be verified, pause. A legitimate seller should be able to explain the process without threats, secrecy or unreasonable urgency.",
        ],
      },
    ],
    resources: [
      {
        label: "FTC consumer alert about gold-bar delivery scams",
        href: "https://consumer.ftc.gov/consumer-alerts/2025/07/real-government-agents-arent-asking-you-buy-and-deliver-gold-bars",
      },
    ],
    ctaNote:
      "No online checklist can authenticate a high-value bar by itself. Use an independent qualified inspection and verify the counterparty before payment.",
    cta: {
      label: "Ask about a safe buying process",
      href: "/contact?subject=Individual%20Gold%20Buying%20Question",
    },
  },
  {
    slug: "tantalum-coltan-uganda",
    title: "How to buy tantalum and coltan from Uganda",
    description:
      "What processors and trading houses should demand before taking Great Lakes tantalum or coltan: coltan versus metal, Ta₂O₅ grade, OECD 3TG due diligence, ICGLR certificates, and how to enquire from Kampala without treating undocumented ore as a stock list.",
    date: "2026-12-05",
    keywords: [
      "buy tantalum Uganda",
      "coltan export Uganda",
      "tantalum concentrate East Africa",
      "conflict free tantalum",
      "3TG minerals Uganda",
      "ICGLR tantalum certification",
      "responsible coltan sourcing",
      "tantalum buyer due diligence",
      "coltan Kampala",
      "Great Lakes tantalum",
    ],
    sections: [
      {
        heading: "Who should read this",
        paragraphs: [
          "This guide is for processors, trading houses, capacitor and alloy buyers, and compliance teams that need documented tantalum or coltan from East Africa. It is also for a buyer who has been offered “Ugandan coltan” by email and needs a way to test whether the file is real.",
          "Diamond Capital Africa’s principal product is assay-verified gold. Tantalum is a separate enquiry desk. There is no standing online catalogue, no published tonne figure, and no gold-style spot ticker for this metal. If you want gold bars, use the gold buying pages. If you are offering undocumented ore for sale, this page is not the intake.",
        ],
      },
      {
        heading: "Coltan, tantalum, and what buyers actually purchase",
        paragraphs: [
          "Coltan is the trade name for columbite-tantalite ore. Tantalum is the metal recovered from it. Niobium sits in the same mineral and is reported with the tantalum. Most first-step commercial lots are tantalite concentrate. The commercial quantity is contained tantalum pentoxide, written as Ta₂O₅, not a kilo price copied from the gold market.",
          "Downstream users — capacitor manufacturers, superalloy mills, medical and chemical equipment makers — take tantalum metal, powder, wire or mill products from a processor that can pass a Responsible Minerals Assurance Process (RMAP) audit. Name the form you take. A request for “coltan bars”, “99.99% tantalum bricks”, or a CIF discount against an unpublished stock list is not a specification a serious desk can quote.",
        ],
      },
      {
        heading: "Why the Great Lakes region is the market",
        paragraphs: [
          "The Democratic Republic of the Congo accounts for about half of world mine output of tantalum. Rwanda, Nigeria and Brazil follow. The ore is used in electronics because tantalum capacitors are small, stable and heat-tolerant. That industrial demand is why undocumented coltan from conflict-affected areas keeps attracting buyers who skip the file.",
          "Uganda is a licensed trading jurisdiction on that corridor. The Mining and Minerals Act 2022 incorporates the International Conference on the Great Lakes Region (ICGLR) Regional Certification Mechanism, which Uganda launched in 2023. Geography does not make every lot legitimate. A Kampala or Kasese address is not an origin. The origin is the mine or washing site named on the documents, if those documents survive independent checks.",
        ],
      },
      {
        heading: "What Diamond Capital Africa will and will not do",
        paragraphs: [
          "The Kampala desk will discuss a documented lot when the buyer names a company, a country, a product form, a monthly volume and a destination. The written terms, when they exist, name the material, the grade or assay basis, the quantity, the price basis and the delivery point. Settlement expectations are set in that writing, not in a later chat message.",
          "A gold dealer licence does not automatically cover coltan. Uganda mineral dealer and export permits are specific to the mineral. Diamond Capital Africa will only transact tantalum or coltan under the permits that name that mineral. Buyers should confirm licence details on the Uganda Mining Cadastre rather than rely on a website.",
          "The proposed gold refinery and assay laboratory are gold projects. They do not process coltan. Gold Savings, the institutional gold network, bar formats and the gold market ticker are unchanged. Do not read this guide as a claim that those gold products now include tantalum.",
        ],
        cta: {
          label: "Send a tantalum enquiry",
          href: "/contact?subject=Tantalum%20/%20coltan",
        },
      },
      {
        heading: "Due diligence that has to be on the file",
        paragraphs: [
          "Tin, tantalum, tungsten and gold are the 3TG minerals covered by the OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas. The same family of rules sits behind the EU conflict-minerals regulation and customer RMAP programmes. For tantalum, the file is the product.",
          "A workable file identifies the supplier, beneficial owners, the mine or washing site where records exist, the transport legs, and the export permits. ICGLR certificates, bag or drum identifiers, and an assay that matches those identifiers belong with the offer. OECD Annex II red flags — conflict finance, child labour, forced labour, bribery, and fraudulent documentation — stop the lot. A photograph of a certificate, a warehouse video, or a claim that the material is “already in Kampala” is not the file.",
          "Great Lakes coltan is high-risk precisely because undocumented ore is mixed into formal exports. Treating Uganda, Rwanda or the DRC as a rubber stamp is how those lots move. A buyer who cannot say which origin and certification standard they will accept is not ready to take a quote.",
        ],
      },
      {
        heading: "How an enquiry works",
        paragraphs: [
          "The sequence is short. You enquire. Diamond Capital Africa says whether a documented lot can be discussed. You complete KYC suited to the size of the order and the destination market. If the records support it, both sides receive written terms. Assay, packing list and export papers travel with that lot. If the records do not support it, there is no offer.",
          "The contract is with Diamond Capital Africa, Plot 42, Nakasero Road, Kampala. The commercial contact is Tim. Payment instructions belong to that company and are confirmed in the contract, not in a WhatsApp message from a new number.",
        ],
      },
      {
        heading: "Offers that should stop the conversation",
        paragraphs: [
          "Pause if someone quotes tantalum like gold: a kilo price, CIF free, “already loaded”, or a discount that absorbs freight, tax and security. Concentrate is industrial cargo. Grade, moisture, packing and contained Ta₂O₅ decide value. Those items appear in the terms. They are not absorbed so the lot can look cheap.",
          "Pause if the seller cannot name the mineral permit, the origin, or the assay method. Pause if they ask for a travel ticket, a registration fee, or a release charge to a personal account. Pause if bank details change in chat after the contract was signed. Pause if they offer to swap a DRC origin for a Ugandan certificate without a paper trail that survives a third-party check.",
        ],
      },
      {
        heading: "What to send in the first message",
        paragraphs: [
          "Company name, country, product form (coltan concentrate, tantalum metal or powder, or other), monthly volume, destination, and the origin or certification standard you can accept. Add the Ta₂O₅ range you buy if you have one. Leave passport copies, proof-of-funds files and bank instruments out of the first email. Those come after the lot is scoped.",
          "If you already hold concentrate and need it moved, say so in the message and name the origin, the current location and the destination. Shipping a 3TG lot is a separate instruction from buying one, and it still needs the same origin file.",
        ],
      },
    ],
    resources: [
      {
        label: "OECD Due Diligence Guidance for Responsible Mineral Supply Chains",
        href: "https://www.oecd.org/en/publications/2016/04/oecd-due-diligence-guidance-for-responsible-supply-chains-of-minerals-from-conflict-affected-and-high-risk-areas_g1g65996.html",
      },
      {
        label: "Uganda Mining Cadastre: active mineral dealer and refining licences",
        href: "https://dgsmportal.minerals.go.ug/site/CustomHtml.aspx?PageID=52f595a4-c713-4809-9e33-89e0a2ac6ea5",
      },
      {
        label: "ICGLR Regional Certification Mechanism",
        href: "https://www.icglr.org/",
      },
      {
        label: "Responsible Minerals Initiative: RMAP",
        href: "https://www.responsiblemineralsinitiative.org/responsible-minerals-assurance-process/",
      },
    ],
    ctaNote:
      "Tantalum is an enquiry desk, not a stock list. Gold remains Diamond Capital Africa’s principal product. A lot is discussed only when origin, licence and assay records can support written terms.",
    cta: {
      label: "Enquire about tantalum",
      href: "/contact?subject=Tantalum%20/%20coltan",
    },
    secondaryCtas: [
      {
        label: "Tantalum enquiry desk",
        href: "/tantalum",
        note: "Status, due diligence expectations, and what this desk will not claim.",
      },
      {
        label: "中文询盘（中国采购商）",
        href: "/tantalum/zh",
        note: "Simplified Chinese page for processors and trading houses in China.",
      },
      {
        label: "Buy gold",
        href: "/contact?subject=Buy%20Gold",
        note: "Assay-verified fine gold remains the principal product. FOB Kampala or CIF Dubai.",
      },
    ],
  },
];

export function getBuyerGuide(slug: string): BuyerGuide | undefined {
  return buyerGuides.find((guide) => guide.slug === slug);
}
