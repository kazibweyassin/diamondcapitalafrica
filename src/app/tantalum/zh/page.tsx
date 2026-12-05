import TantalumLanding from "@/components/TantalumLanding";
import {
  tantalumHeroImage,
  tantalumLanguages,
  tantalumZhPageMeta,
} from "@/data/tantalum";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: tantalumZhPageMeta.title,
  description: tantalumZhPageMeta.description,
  path: tantalumZhPageMeta.path,
  image: tantalumHeroImage,
  keywords: tantalumZhPageMeta.keywords,
  locale: "zh_CN",
  languages: { ...tantalumLanguages },
});

export default function TantalumZhPage() {
  return <TantalumLanding lang="zh" />;
}
