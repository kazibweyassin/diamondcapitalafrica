import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Users } from "lucide-react";
import { company } from "@/data/content";
import { images } from "@/data/images";
import { institutionalMembership, networkPillars } from "@/data/network";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Institutional Gold Network",
  description:
    "Buy assay-verified gold from Diamond Capital Africa. Sign up for a buyer account. There is no membership fee.",
  path: "/network",
  image: images.pageHero.operations,
  keywords: [
    "buy gold from Uganda dealer",
    "FOB Kampala gold",
    "CIF Dubai gold",
    "licensed gold dealer Kampala",
    "institutional gold buyer",
    "buyer sign in",
  ],
});

const pillarIcons = [ShieldCheck, Users];

const actionButton =
  "inline-flex min-h-11 flex-1 items-center justify-center rounded px-5 py-2.5 text-center text-sm font-semibold transition";

export default function NetworkPage() {
  return (
    <>
      <section className="relative bg-primary">
        <Image
          src={images.pageHero.operations}
          alt="Diamond Capital Africa Institutional Gold Network"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/92 to-primary/70" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gold sm:text-sm sm:tracking-wider">
            Licensed dealer
          </p>
          <h1 className="max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Buy gold from {company.shortName}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {company.name} sells assay-verified fine gold. The contract, assay,
            and export are with DCA.
          </p>

          <div className="mt-8 max-w-xl">
            <article className="rounded-lg bg-white p-5 text-primary shadow-lg md:p-6">
              <h2 className="text-xl font-bold">Buyers</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {institutionalMembership.summary} Sign up to request access.
                Sign in after DCA emails your password.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/network/access"
                  className={`${actionButton} bg-gold text-primary hover:bg-gold-light`}
                >
                  Sign up
                </Link>
                <Link
                  href="/network/login"
                  className={`${actionButton} border border-primary/25 text-primary hover:border-gold hover:text-gold-dark`}
                >
                  Sign in
                </Link>
                <Link
                  href="/contact?subject=Buy%20Gold"
                  className={`${actionButton} border border-primary/25 text-primary hover:border-gold hover:text-gold-dark`}
                >
                  Buy gold
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
        <section>
          <h2 className="mb-5 text-xl font-bold text-primary md:mb-6 md:text-2xl">
            How it works
          </h2>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {networkPillars.map((pillar, i) => {
              const Icon = pillarIcons[i] ?? ShieldCheck;
              return (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-border bg-white p-4 shadow-sm md:p-6"
                >
                  <Icon className="mb-3 text-gold" size={28} />
                  <h3 className="mb-2 font-bold text-primary">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
