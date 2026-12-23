"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { site } from "@/content/site";

/**
 * On phones, calling and asking for a quote stay one tap away at the bottom of every page.
 * Where the page has its own quote form (marked with data-quote-form), "Get a quote" jumps to it.
 */
export function MobileActionBar() {
  const goToQuote = (event: MouseEvent<HTMLAnchorElement>) => {
    const form = document.querySelector<HTMLElement>("[data-quote-form]");
    if (!form) return;
    event.preventDefault();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    form.querySelector<HTMLInputElement>("input[name='name']")?.focus({ preventScroll: true });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid h-(--action-bar-h) grid-cols-2 gap-2 border-t border-line bg-page/95 px-3 py-2 backdrop-blur-sm nav:hidden">
      <a href={site.phone.href} className="btn btn-outline min-h-0">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 2.5h3.5l1.5 4-2 1.5c1 2.4 2.6 4 5 5l1.5-2 4 1.5V16c0 .8-.7 1.5-1.5 1.5C8.6 17.5 2.5 11.4 2.5 4c0-.8.7-1.5 1.5-1.5z" />
        </svg>
        Call now
      </a>
      <Link href="/contact" className="btn btn-primary min-h-0" onClick={goToQuote}>
        Get a quote
      </Link>
    </div>
  );
}
