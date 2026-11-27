"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { investmentOverviewPdf } from "@/data/investment";
import { trackEvent } from "@/lib/analytics";
import {
  isInvestmentPopupDismissed,
  markInvestmentPopupShownThisSession,
  setInvestmentPopupDismissed,
  wasInvestmentPopupShownThisSession,
} from "@/lib/storage";

const DELAY_MS = 10_000;
const SCROLL_THRESHOLD = 0.4;
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function isExcludedPath(pathname: string): boolean {
  if (pathname === "/" || pathname === "") return true;
  if (pathname.startsWith("/services")) return true;
  if (pathname.startsWith("/how-to-buy")) return true;
  if (pathname.startsWith("/contact")) return true;
  if (pathname.startsWith("/network")) return true;
  if (pathname.startsWith("/gold-in-uganda")) return true;
  if (pathname.startsWith("/guides")) return true;
  if (pathname.startsWith("/about-gold")) return true;
  if (pathname === "/investors/investment-opportunity") return true;
  if (pathname.startsWith("/legal")) return true;
  return false;
}

function isOtherOverlayOpen(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.dcaOverlayOpen === "true";
}

export default function InvestmentPopup() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const viewedTracked = useRef(false);
  const pendingOpen = useRef(false);

  const [open, setOpen] = useState(false);

  const pagePath = pathname || "/";
  const excluded = isExcludedPath(pagePath);
  const showDialog = open && !excluded;

  const canConsiderShowing = useCallback(() => {
    if (isExcludedPath(pagePath)) return false;
    if (isInvestmentPopupDismissed()) return false;
    if (wasInvestmentPopupShownThisSession()) return false;
    return true;
  }, [pagePath]);

  const tryOpen = useCallback(() => {
    if (!canConsiderShowing()) return;
    if (isOtherOverlayOpen()) {
      pendingOpen.current = true;
      return;
    }
    pendingOpen.current = false;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    markInvestmentPopupShownThisSession();
    setOpen(true);
  }, [canConsiderShowing]);

  const dismiss = useCallback(
    (reason: "close" | "not_now" | "escape" | "overlay") => {
      setInvestmentPopupDismissed();
      setOpen(false);
      trackEvent("investment_popup_dismissed", {
        page_path: pagePath,
        reason,
      });
      previouslyFocused.current?.focus?.();
    },
    [pagePath]
  );

  useEffect(() => {
    if (!isClient) return;
    if (!canConsiderShowing()) return;

    let opened = false;

    function openOnce() {
      if (opened) return;
      opened = true;
      tryOpen();
    }

    const timer = window.setTimeout(openOnce, DELAY_MS);

    function onScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= SCROLL_THRESHOLD) openOnce();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isClient, canConsiderShowing, tryOpen, pagePath]);

  useEffect(() => {
    if (!isClient) return;

    function onOverlayChange() {
      if (!pendingOpen.current) return;
      if (isOtherOverlayOpen()) return;
      if (!canConsiderShowing()) {
        pendingOpen.current = false;
        return;
      }
      tryOpen();
    }

    window.addEventListener("dca:overlay-change", onOverlayChange);
    return () =>
      window.removeEventListener("dca:overlay-change", onOverlayChange);
  }, [isClient, canConsiderShowing, tryOpen]);

  useEffect(() => {
    if (!showDialog || viewedTracked.current) return;
    viewedTracked.current = true;
    trackEvent("investment_popup_viewed", { page_path: pagePath });
  }, [showDialog, pagePath]);

  useEffect(() => {
    if (!showDialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusables = () =>
      dialog
        ? (Array.from(dialog.querySelectorAll(FOCUSABLE)) as HTMLElement[])
        : [];

    focusables()[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss("escape");
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const items = focusables();
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (event.shiftKey) {
        if (document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        }
      } else if (document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showDialog, dismiss]);

  if (!isClient || !showDialog) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/55 p-0 sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close investment opportunity dialog"
        className="absolute inset-0"
        onClick={() => dismiss("overlay")}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative z-10 flex max-h-[min(88vh,560px)] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              Refinery development · Uganda
            </p>
            <h2
              id={titleId}
              className="mt-1 text-lg font-bold leading-snug text-primary sm:text-xl"
            >
              Build a modern gold refinery
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dismiss("close")}
            aria-label="Close dialog"
            className="shrink-0 rounded p-2 text-muted transition hover:bg-section-alt hover:text-foreground"
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4 sm:px-6">
          <p id={descId} className="text-sm leading-relaxed text-muted">
            We&apos;re inviting strategic investors and operating partners to
            explore a proposed precious-metals processing platform in East Africa.
          </p>

          <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
            <li className="rounded-lg border border-border bg-section-alt px-3.5 py-3">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-muted">
                Indicative capital
              </span>
              <span className="mt-1 block font-semibold text-primary">USD 4 million</span>
            </li>
            <li className="rounded-lg border border-border bg-section-alt px-3.5 py-3">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-muted">
                Initial capacity
              </span>
              <span className="mt-1 block font-semibold text-primary">50 kg / month</span>
            </li>
            <li className="rounded-lg border border-border bg-section-alt px-3.5 py-3">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-muted">
                Planned expansion
              </span>
              <span className="mt-1 block font-semibold text-primary">Up to 150 kg / month</span>
            </li>
            <li className="rounded-lg border border-border bg-section-alt px-3.5 py-3">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-muted">
                Target timeline
              </span>
              <span className="mt-1 block font-semibold text-primary">9–12 months</span>
            </li>
          </ul>

          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            Preliminary planning assumptions; subject to independent due diligence.
          </p>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/investors/investment-opportunity"
              onClick={() => {
                trackEvent("investment_popup_opportunity_clicked", {
                  page_path: pagePath,
                });
                setInvestmentPopupDismissed();
                setOpen(false);
              }}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Explore the project
            </Link>
            <a
              href={investmentOverviewPdf.path}
              download={investmentOverviewPdf.filename}
              onClick={() => {
                trackEvent("investment_popup_download_clicked", {
                  page_path: pagePath,
                });
              }}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-primary/25 px-4 py-2.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-section-alt"
            >
              Download overview
            </a>
            <button
              type="button"
              onClick={() => dismiss("not_now")}
              className="min-h-10 text-sm font-medium text-muted transition hover:text-primary sm:px-3"
            >
              Not now
            </button>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            This communication is provided solely for preliminary discussion. It
            does not constitute an offer of securities, investment advice, a
            financing commitment or a guarantee of returns.
          </p>
        </div>
      </div>
    </div>
  );
}
