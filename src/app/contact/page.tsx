"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { company } from "@/data/content";
import {
  tantalumEnquirySubject,
  tantalumFormZh,
  tantalumProductOptions,
  tantalumProductOptionsZh,
  tantalumWhatsAppHref,
  tantalumWhatsAppTextZh,
} from "@/data/tantalum";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import TrustPrequalBlock from "@/components/TrustPrequalBlock";
import { setContactFormSuccessFlag } from "@/lib/storage";
import { useActiveInquiryLine, useActiveWhatsAppUrl } from "@/lib/whatsapp";
import RotatingPhones from "@/components/RotatingPhones";

const subjects = [
  "Buy Gold",
  tantalumEnquirySubject,
  "Export Services",
  "Gold export and transport",
  "Secure gold shipping",
  "Assay & Testing",
  "Gold Supplier Due Diligence",
  "Seller Licence Review",
  "Institutional Network Access",
  "Investor Relations",
  "Media Enquiry",
  "Other",
];

const purchaseSubjects = new Set(["Buy Gold", "Export Services"]);
const shippingSubjects = new Set(["Secure gold shipping"]);
const tantalumSubjects = new Set([tantalumEnquirySubject]);

const deliveryOptions = [
  "FOB Kampala",
  "CIF Dubai",
  "Escorted insured delivery",
] as const;

const subjectAliases: Record<string, string> = {
  "Gold Buying Enquiry": "Buy Gold",
  "Gold Export Enquiry": "Buy Gold",
  "Individual Gold Buying Question": "Buy Gold",
  "Verified Supplier Application": "Buy Gold",
  "Refining Services": "Other",
  Tantalum: tantalumEnquirySubject,
  Coltan: tantalumEnquirySubject,
  "Tantalum / coltan": tantalumEnquirySubject,
  钽: tantalumEnquirySubject,
  钶钽矿: tantalumEnquirySubject,
  钽矿询盘: tantalumEnquirySubject,
};

function ContactForm({ chinese }: { chinese: boolean }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("subject");
  const defaultSubject = chinese
    ? tantalumEnquirySubject
    : (requested && subjectAliases[requested]) ||
      (requested && subjects.includes(requested) ? requested : subjects[0]);
  const productOptions = chinese
    ? tantalumProductOptionsZh
    : tantalumProductOptions;
  const zh = chinese ? tantalumFormZh : null;

  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    monthlyKilos: "",
    delivery: deliveryOptions[0] as string,
    origin: "",
    destination: "",
    weight: "",
    tantalumProduct: productOptions[0] as string,
    tantalumVolume: "",
    subject: defaultSubject,
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = zh?.nameRequired ?? "Name is required";
    if (!form.email.trim()) next.email = zh?.emailRequired ?? "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = zh?.emailInvalid ?? "Enter a valid email";
    }
    const purchase = purchaseSubjects.has(form.subject);
    const shipping = shippingSubjects.has(form.subject);
    const tantalum = tantalumSubjects.has(form.subject);
    if (purchase) {
      if (!form.company.trim()) next.company = "Company is required";
      if (!form.country.trim()) next.country = "Country is required";
      if (!form.monthlyKilos.trim()) next.monthlyKilos = "Monthly kilos are required";
      if (!form.delivery) next.delivery = "Delivery is required";
    } else if (tantalum) {
      if (!form.company.trim())
        next.company = zh?.companyRequired ?? "Company is required";
      if (!form.country.trim())
        next.country = zh?.countryRequired ?? "Country is required";
      if (!form.tantalumProduct)
        next.tantalumProduct = zh?.productRequired ?? "Product form is required";
      if (!form.tantalumVolume.trim())
        next.tantalumVolume =
          zh?.volumeRequired ?? "Monthly volume is required";
      if (!form.destination.trim())
        next.destination = zh?.destinationRequired ?? "Destination is required";
    } else if (shipping) {
      if (!form.company.trim()) next.company = "Company is required";
      if (!form.origin.trim()) next.origin = "Origin is required";
      if (!form.destination.trim()) next.destination = "Destination is required";
      if (!form.weight.trim()) next.weight = "Weight is required";
    } else if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Message must be at least 10 characters";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError("");

    try {
      const purchase = purchaseSubjects.has(form.subject);
      const shipping = shippingSubjects.has(form.subject);
      const tantalum = tantalumSubjects.has(form.subject);
      const details = purchase
        ? [
            `Company: ${form.company.trim()}`,
            `Country: ${form.country.trim()}`,
            `Monthly volume: ${form.monthlyKilos.trim()}`,
            `Delivery: ${form.delivery}`,
          ]
        : tantalum
          ? [
              ...(chinese ? ["Language: zh-CN"] : []),
              `Company: ${form.company.trim()}`,
              `Country: ${form.country.trim()}`,
              `Product: ${form.tantalumProduct}`,
              `Monthly volume: ${form.tantalumVolume.trim()}`,
              `Destination: ${form.destination.trim()}`,
            ]
          : shipping
          ? [
              `Company: ${form.company.trim()}`,
              `Origin: ${form.origin.trim()}`,
              `Destination: ${form.destination.trim()}`,
              `Weight: ${form.weight.trim()}`,
            ]
          : [];
      const message = [...details, form.message.trim()]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: form.subject,
          message,
        }),
      });

      const json = await res.json();

      if (!json.success) {
        setServerError(json.error ?? (zh?.networkError ?? "Failed to submit enquiry"));
        return;
      }

      setReferenceId(json.data.id);
      setContactFormSuccessFlag();
      setSubmitted(true);
    } catch {
      setServerError(zh?.networkError ?? "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-gold bg-section-alt p-8">
        <p className="text-lg font-semibold text-primary">
          {zh?.successTitle ?? "Thank you for your enquiry"}
        </p>
        <p className="mt-2 text-sm text-muted">
          {zh?.successBody ?? "Your reference number is"}{" "}
          <strong className="text-foreground">{referenceId}</strong>
          {zh ? `。${zh.successNote}` : ". Our team has received your message and will respond within one business day."}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              company: "",
              country: "",
              monthlyKilos: "",
              delivery: deliveryOptions[0],
              origin: "",
              destination: "",
              weight: "",
              tantalumProduct: productOptions[0],
              tantalumVolume: "",
              subject: chinese ? tantalumEnquirySubject : subjects[0],
              message: "",
            });
          }}
          className="mt-6 text-sm font-semibold text-gold-dark transition hover:text-gold"
        >
          {zh?.another ?? "Send another enquiry"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {serverError && (
        <p className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {serverError}
        </p>
      )}
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          {zh?.name ?? "Full Name"}
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name}</p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          {zh?.emailLabel ?? "Email Address"}
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email}</p>
        )}
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium">
          {zh?.phone ?? "Phone Number"}
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
        />
      </div>
      {purchaseSubjects.has(form.subject) && (
        <>
          <div>
            <label htmlFor="company" className="mb-1 block text-sm font-medium">
              Company
            </label>
            <input
              id="company"
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.company && (
              <p className="mt-1 text-xs text-red-500">{errors.company}</p>
            )}
          </div>
          <div>
            <label htmlFor="country" className="mb-1 block text-sm font-medium">
              Country
            </label>
            <input
              id="country"
              type="text"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.country && (
              <p className="mt-1 text-xs text-red-500">{errors.country}</p>
            )}
          </div>
          <div>
            <label htmlFor="monthlyKilos" className="mb-1 block text-sm font-medium">
              Monthly kilos
            </label>
            <input
              id="monthlyKilos"
              type="text"
              placeholder="e.g. 10 kg"
              value={form.monthlyKilos}
              onChange={(e) => setForm({ ...form, monthlyKilos: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.monthlyKilos && (
              <p className="mt-1 text-xs text-red-500">{errors.monthlyKilos}</p>
            )}
          </div>
          <div>
            <label htmlFor="delivery" className="mb-1 block text-sm font-medium">
              Delivery
            </label>
            <select
              id="delivery"
              value={form.delivery}
              onChange={(e) => setForm({ ...form, delivery: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            >
              {deliveryOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            {errors.delivery && (
              <p className="mt-1 text-xs text-red-500">{errors.delivery}</p>
            )}
          </div>
        </>
      )}
      {tantalumSubjects.has(form.subject) && (
        <>
          <div>
            <label htmlFor="company" className="mb-1 block text-sm font-medium">
              {zh?.company ?? "Company"}
            </label>
            <input
              id="company"
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.company && (
              <p className="mt-1 text-xs text-red-500">{errors.company}</p>
            )}
          </div>
          <div>
            <label htmlFor="country" className="mb-1 block text-sm font-medium">
              {zh?.country ?? "Country"}
            </label>
            <input
              id="country"
              type="text"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.country && (
              <p className="mt-1 text-xs text-red-500">{errors.country}</p>
            )}
          </div>
          <div>
            <label htmlFor="tantalumProduct" className="mb-1 block text-sm font-medium">
              {zh?.product ?? "Product"}
            </label>
            <select
              id="tantalumProduct"
              value={form.tantalumProduct}
              onChange={(e) =>
                setForm({ ...form, tantalumProduct: e.target.value })
              }
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            >
              {productOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            {errors.tantalumProduct && (
              <p className="mt-1 text-xs text-red-500">
                {errors.tantalumProduct}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="tantalumVolume" className="mb-1 block text-sm font-medium">
              {zh?.volume ?? "Monthly volume"}
            </label>
            <input
              id="tantalumVolume"
              type="text"
              placeholder={zh?.volumePlaceholder ?? "e.g. 5 tonnes concentrate"}
              value={form.tantalumVolume}
              onChange={(e) =>
                setForm({ ...form, tantalumVolume: e.target.value })
              }
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.tantalumVolume && (
              <p className="mt-1 text-xs text-red-500">{errors.tantalumVolume}</p>
            )}
          </div>
          <div>
            <label htmlFor="destination" className="mb-1 block text-sm font-medium">
              {zh?.destination ?? "Destination"}
            </label>
            <input
              id="destination"
              type="text"
              placeholder={zh?.destinationPlaceholder ?? "Where the lot needs to go"}
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.destination && (
              <p className="mt-1 text-xs text-red-500">{errors.destination}</p>
            )}
          </div>
        </>
      )}
      {shippingSubjects.has(form.subject) && (
        <>
          <div>
            <label htmlFor="company" className="mb-1 block text-sm font-medium">
              Company
            </label>
            <input
              id="company"
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.company && (
              <p className="mt-1 text-xs text-red-500">{errors.company}</p>
            )}
          </div>
          <div>
            <label htmlFor="origin" className="mb-1 block text-sm font-medium">
              Origin
            </label>
            <input
              id="origin"
              type="text"
              placeholder="Where the gold is now"
              value={form.origin}
              onChange={(e) => setForm({ ...form, origin: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.origin && (
              <p className="mt-1 text-xs text-red-500">{errors.origin}</p>
            )}
          </div>
          <div>
            <label htmlFor="destination" className="mb-1 block text-sm font-medium">
              Destination
            </label>
            <input
              id="destination"
              type="text"
              placeholder="Where it needs to go"
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.destination && (
              <p className="mt-1 text-xs text-red-500">{errors.destination}</p>
            )}
          </div>
          <div>
            <label htmlFor="weight" className="mb-1 block text-sm font-medium">
              Weight
            </label>
            <input
              id="weight"
              type="text"
              placeholder="e.g. 5 kg"
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
              className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
            />
            {errors.weight && (
              <p className="mt-1 text-xs text-red-500">{errors.weight}</p>
            )}
          </div>
        </>
      )}
      {!chinese && (
      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium">
          Subject
        </label>
        <select
          id="subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
        >
          {subjects.map((subject) => (
            <option key={subject}>{subject}</option>
          ))}
        </select>
      </div>
      )}
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          {zh?.message ??
            `Message${
              purchaseSubjects.has(form.subject) ||
              shippingSubjects.has(form.subject) ||
              tantalumSubjects.has(form.subject)
                ? " (optional)"
                : ""
            }`}
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded border border-border px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded bg-gold px-6 py-3 text-sm font-semibold text-primary transition hover:bg-gold-light disabled:opacity-60"
      >
        {submitting
          ? zh?.sending ?? "Sending..."
          : purchaseSubjects.has(form.subject)
            ? "Request an offer"
            : tantalumSubjects.has(form.subject)
              ? zh?.submit ?? "Send tantalum enquiry"
              : shippingSubjects.has(form.subject)
                ? "Request a shipping quote"
                : "Send Enquiry"}
      </button>
    </form>
  );
}

function ContactContent() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang");
  const subject = searchParams.get("subject");
  const chinese =
    lang === "zh" ||
    lang === "zh-CN" ||
    subject === "钽" ||
    subject === "钶钽矿" ||
    subject === "钽矿询盘";
  const zh = chinese ? tantalumFormZh : null;
  const defaultWhatsApp = useActiveWhatsAppUrl();
  const { active } = useActiveInquiryLine();
  const whatsappUrl = chinese
    ? tantalumWhatsAppHref(active.tel, tantalumWhatsAppTextZh)
    : defaultWhatsApp;

  return (
    <div lang={chinese ? "zh-CN" : undefined}>
      <section className="relative h-64 bg-primary md:h-80">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 lg:px-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            {zh?.heroTitle ?? "Contact Us"}
          </h1>
          <p className="mt-2 max-w-xl text-white/80">
            {zh?.heroLede ??
              "Buy assay-verified gold. Send your company, country, monthly kilos, and delivery. We reply with a written offer."}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-2xl font-bold text-primary">
              {zh?.getInTouch ?? "Get in touch"}
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="mt-1 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold">{zh?.headOffice ?? "Head Office"}</p>
                  <p className="text-sm text-muted">{company.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={20} className="mt-1 shrink-0 text-gold" />
                <RotatingPhones variant="contact" />
              </div>
              <div className="flex items-start gap-4">
                <WhatsAppIcon className="mt-1 size-5 shrink-0 text-[#25D366]" />
                <div>
                  <p className="font-semibold">{zh?.whatsapp ?? "WhatsApp"}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition hover:text-gold"
                  >
                    {zh ? `${zh.chatWith} ${company.contactName}` : `Chat with ${company.contactName}`}
                  </a>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20bd5a] sm:w-auto"
              >
                <WhatsAppIcon className="size-5" />
                {zh?.whatsappCta ?? "Message on WhatsApp"}
              </a>
              <div className="flex items-start gap-4">
                <Mail size={20} className="mt-1 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold">{zh?.email ?? "Email"}</p>
                  <a
                    href={`mailto:${company.email}`}
                    className="text-sm text-muted transition hover:text-gold"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={20} className="mt-1 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold">{zh?.hours ?? "Business Hours"}</p>
                  <p className="text-sm text-muted">
                    {zh?.weekdays ?? "Mon-Fri: 8:00 AM-6:00 PM EAT"}
                  </p>
                  <p className="text-sm text-muted">
                    {zh?.saturday ?? "Sat: 9:00 AM-1:00 PM EAT"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ContactForm chinese={chinese} />
        </div>

        {chinese ? (
          <section className="mt-16 border-t border-border pt-12">
            <h2 className="text-2xl font-bold text-primary">{zh?.noteTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">{zh?.noteBody}</p>
            <Link
              href="/tantalum/zh"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
            >
              返回中文钽矿页
              <ArrowRight size={14} />
            </Link>
          </section>
        ) : (
        <section className="mt-16 border-t border-border pt-12">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-primary">
                For gold export buyers
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                Help us prioritise serious enquiries. Include volume, destination,
                and delivery preference. Full procedure on{" "}
                <Link
                  href="/how-to-buy"
                  className="font-semibold text-gold-dark hover:text-gold"
                >
                  How to buy gold
                </Link>
                .
              </p>
            </div>
            <Link
              href="/how-to-buy"
              className="inline-flex items-center gap-1 text-sm font-semibold text-gold-dark transition hover:text-gold"
            >
              Buying procedure
              <ArrowRight size={14} />
            </Link>
          </div>
          <TrustPrequalBlock compact showProcedureLink={false} />
        </section>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-sm text-muted">Loading form...</p>}>
      <ContactContent />
    </Suspense>
  );
}
