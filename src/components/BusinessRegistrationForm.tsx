"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const fieldClass =
  "mt-2 w-full rounded-sm border border-[#cfd8cf] bg-white px-4 py-3 text-sm text-[#18372e] outline-none transition placeholder:text-[#87938b] focus:border-[#587762] focus:ring-2 focus:ring-[#587762]/15";
const labelClass = "block text-sm font-medium text-[#28483c]";

export default function BusinessRegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello, I want to register a company in Uganda.",
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `Country: ${String(data.get("country") ?? "").trim()}`,
      `Package: ${String(data.get("package") ?? "").trim()}`,
      `Activity: ${String(data.get("business") ?? "").trim()}`,
      "Please send the document checklist and the government fees.",
    ].join("\n");

    setSubmitted(true);
    window.open(
      `https://wa.me/256704833021?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  if (submitted) {
    return (
      <div role="status" className="border border-[#c8d6c9] bg-white p-7 sm:p-9">
        <h3 className="text-xl font-semibold text-[#18372e]">Your instruction is ready</h3>
        <p className="mt-3 text-sm leading-6 text-[#5b6c63]">
          If WhatsApp did not open, message the registration desk on{" "}
          <a className="font-semibold text-[#18372e] underline underline-offset-4" href="tel:+256704833021">
            +256 704 833 021
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-[#42694b] underline underline-offset-4"
        >
          Send another instruction
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#d5ddd4] bg-white p-5 shadow-[0_24px_60px_-48px_rgba(20,55,42,0.45)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass} htmlFor="business-name">
          Your name
          <input className={fieldClass} id="business-name" name="name" autoComplete="name" required />
        </label>
        <label className={labelClass} htmlFor="business-country">
          Country
          <input className={fieldClass} id="business-country" name="country" autoComplete="country-name" required />
        </label>
      </div>
      <label className={`${labelClass} mt-5`} htmlFor="business-package">
        Package
        <select className={fieldClass} id="business-package" name="package" defaultValue="Business Ready — US$650 service fee">
          <option>Starter — US$450 service fee</option>
          <option>Business Ready — US$650 service fee</option>
          <option>Investor — US$950 service fee</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label className={`${labelClass} mt-5`} htmlFor="business-activity">
        Company activity
        <input
          className={fieldClass}
          id="business-activity"
          name="business"
          placeholder="Trading, agriculture, technology"
          required
        />
      </label>
      <button
        type="submit"
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#244c3a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#17382e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#74b8df] focus-visible:ring-offset-2 sm:w-auto"
      >
        Open WhatsApp with my instruction <ArrowRight size={16} />
      </button>
      <p className="mt-4 text-[11px] leading-5 text-[#78877e]">
        The service fee is fixed. Government and third-party fees are confirmed before filing.
      </p>
    </form>
  );
}
