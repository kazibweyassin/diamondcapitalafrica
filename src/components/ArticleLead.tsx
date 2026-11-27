import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBuyerGuide } from "@/data/buyer-education";

export default function ArticleLead() {
  const guide = getBuyerGuide("buy-gold-export-and-transport");
  if (!guide) return null;

  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-gold">
          Guide
        </p>
        <h2 className="mt-2 max-w-3xl text-2xl font-bold text-primary sm:text-3xl">
          {guide.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {guide.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/guides/${guide.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-gold-light"
          >
            Read the guide
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/contact?subject=Buy%20Gold"
            className="inline-flex min-h-11 items-center gap-2 rounded border border-border px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-gold"
          >
            Buy gold
          </Link>
          <Link
            href="/contact?subject=Gold%20export%20and%20transport"
            className="inline-flex min-h-11 items-center gap-2 rounded border border-border px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-gold"
          >
            Offer transport capacity
          </Link>
        </div>
      </div>
    </section>
  );
}
