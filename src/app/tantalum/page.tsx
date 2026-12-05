import TantalumLanding from "@/components/TantalumLanding";
import {
  tantalumHeroImage,
  tantalumLanguages,
  tantalumPageMeta,
} from "@/data/tantalum";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: tantalumPageMeta.title,
  description: tantalumPageMeta.description,
  path: tantalumPageMeta.path,
  image: tantalumHeroImage,
  keywords: tantalumPageMeta.keywords,
  languages: { ...tantalumLanguages },
});

export default function TantalumPage() {
  return <TantalumLanding lang="en" />;
}
