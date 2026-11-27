import { company } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact | Buy Gold in Uganda",
  description: `Contact ${company.contactName} at ${company.name}, ${company.phone} or ${company.phoneAlt}. Buy assay-verified gold: send your company, country, monthly kilos, and FOB Kampala or CIF Dubai.`,
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}