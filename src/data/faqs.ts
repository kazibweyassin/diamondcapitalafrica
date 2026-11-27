import { absoluteUrl } from "@/lib/seo";

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildGoldFaqs(): FaqItem[] {
  const buyUrl = absoluteUrl("/services#buying");
  const shipUrl = absoluteUrl("/services#shipping");
  const savingsUrl = absoluteUrl("/gold-savings");
  const investUrl = absoluteUrl("/investors/investment-opportunity");
  const homeUrl = absoluteUrl("/");

  return [
    {
      question: "What does Diamond Capital Africa do?",
      answer:
        "Diamond Capital Africa is a licensed gold dealer and exporter headquartered at Plot 42, Nakasero Road, Kampala, Uganda. We sell assay-verified fine gold to institutional buyers, with FOB Kampala or CIF Dubai delivery. The written offer states quantity, purity, price, and incoterm. We also ship gold a client already holds. The shipping quote names the route, the insurance, and the point where risk passes.",
    },
    {
      question: "Where can I buy gold in Uganda?",
      answer: `Diamond Capital Africa works with institutional buyers, international importers, and individual savers. Wholesale buyers can request a written offer at ${buyUrl}. Delivery is FOB Kampala or CIF Dubai. Individuals can start from $20 via our Gold Savings programme at ${savingsUrl}.`,
    },
    {
      question: "Who sells gold bars in Uganda?",
      answer:
        "Diamond Capital Africa is a licensed gold dealer in Kampala that coordinates assay-verified gold supply with OECD-aligned traceability expectations and export documentation for buyers in Uganda, East Africa, and internationally.",
    },
    {
      question: "Can I buy gold from Uganda for delivery to Dubai or Europe?",
      answer: `Yes, subject to availability, KYC and definitive agreements. Diamond Capital Africa offers CIF Dubai for Middle East importers, FOB Kampala for buyer-arranged collection, and escorted insured delivery where the contract names the route. Bank of Uganda clearance and customs documents are prepared where the shipment requires them. Buyers enquire at ${buyUrl}. Shipping for a lot you already hold starts at ${shipUrl}.`,
    },
    {
      question: "Can Diamond Capital Africa ship gold I already hold?",
      answer: `Yes. Secure gold shipping is open to any client. Tell us where the metal is, where it needs to go, and the weight. The quote names the route, the insurance, and the point where risk passes. Routes include FOB Kampala, CIF Dubai, and escorted insured delivery. Air cargo from Uganda leaves through Entebbe. Start at ${shipUrl}.`,
    },
    {
      question: "Who is a licensed gold dealer in Uganda?",
      answer:
        "Diamond Capital Africa is a licensed gold dealer based in Kampala, Uganda. Buyers purchase assay-verified fine gold from us, with FOB Kampala or CIF Dubai delivery and the price on request.",
    },
    {
      question: "What purity of gold bars does Diamond Capital Africa sell?",
      answer:
        "We work with assay-verified fine gold that meets institutional buyer requirements. Every transaction is documented with purity testing and chain-of-custody records appropriate to the counterparty and destination market.",
    },
    {
      question: "Is there a gold refinery in Kampala, Uganda?",
      answer: `Diamond Capital Africa is seeking strategic investment to establish a modern gold refinery and assay laboratory in the Kampala area. The project remains at the development and capital-formation stage. Capacities, costs and timelines are preliminary and subject to due diligence. Learn more at ${investUrl}.`,
    },
    {
      question: "How does gold export work in East Africa?",
      answer: `Diamond Capital Africa prepares assay documentation, Bank of Uganda clearance, and customs paperwork for a gold shipment. Movement of the metal, including gold the client already holds, is quoted as secure gold shipping at ${shipUrl}. The quote names the route, the insurance, and the point where risk passes. Air cargo from Uganda leaves through Entebbe.`,
    },
    {
      question: "Can I save in gold with Diamond Capital Africa?",
      answer: `Yes. Our Gold Savings programme lets you buy and accumulate physical fine gold from $20. Pay via USDT, submit proof of payment, and receive grams at published spot prices. This is bullion savings, not mining shares. Start at ${savingsUrl}.`,
    },
    {
      question: "Does Diamond Capital Africa source gold responsibly in Africa?",
      answer:
        "Yes. We maintain zero-tolerance for conflict gold, require counterparty identification and chain-of-custody records, and align with OECD Due Diligence Guidance. Traceability systems are designed to link origin documentation, assay results, transport logs, and export permits.",
    },
    {
      question: "Which markets does Diamond Capital Africa serve?",
      answer:
        "We work with buyers in Uganda, across East and Central Africa including the Democratic Republic of Congo, and with international counterparties including Dubai, the UAE, and European markets, subject to licensing, KYC and commercial agreements.",
    },
    {
      question: "How can buyers contact Diamond Capital Africa?",
      answer: `Contact Tim at +256 791 462 554 or email info@diamondcapitalafrica.com. Buyers can request a written offer from ${homeUrl}. Shipping enquiries start at ${shipUrl}.`,
    },
  ];
}

export const goldFaqs = buildGoldFaqs();
