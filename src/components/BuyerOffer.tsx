import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buyerOffer } from "@/data/content";

export default function BuyerOffer() {
  return (
    <section className="bg-primary py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {buyerOffer.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {buyerOffer.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {buyerOffer.summary}
            </p>
            <Link
              href={buyerOffer.cta.href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-gold-light"
            >
              {buyerOffer.cta.label}
              <ArrowRight size={16} />
            </Link>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {buyerOffer.terms.map((term) => (
              <div key={term.label} className="rounded-lg bg-white/10 p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-gold">
                  {term.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">{term.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-white/60">
          {buyerOffer.note}
        </p>
      </div>
    </section>
  );
}
