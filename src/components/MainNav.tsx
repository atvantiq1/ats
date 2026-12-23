"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Arrow } from "@/components/Arrow";
import { TradeIcon } from "@/components/TradeIcon";
import type { VerticalSlug } from "@/content/types";

export interface NavTrade {
  slug: VerticalSlug;
  name: string;
  intro: string;
  services: { title: string; blurb: string; href: string }[];
}

interface MainNavProps {
  trades: NavTrade[];
  phone: { display: string; href: string };
}

const CLOSE_DELAY_MS = 160;
/** Matches the `nav` breakpoint in globals.css, where the desktop menu takes over from the phone menu. */
const DESKTOP_NAV_QUERY = "(min-width: 64rem)";

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

/**
 * Desktop: each trade name links to its own page, and hovering it (or pressing the arrow
 * beside it) opens a drop-down listing all its services.
 * Phones: a menu button opens a full-height panel with the same links and lists.
 */
export function MainNav({ trades, phone }: MainNavProps) {
  const [openTrade, setOpenTrade] = useState<VerticalSlug | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTrade, setMobileTrade] = useState<VerticalSlug | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  // The trade whose drop-down a mouse just opened by hovering, so the click that usually follows
  // on its arrow keeps it open instead of closing it again.
  const hoverOpened = useRef<VerticalSlug | null>(null);

  // Any change of page closes the menus, however it happened (a link, or back and forward).
  const pathname = usePathname();
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setOpenTrade(null);
    setMobileOpen(false);
  }

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenTrade(null), CLOSE_DELAY_MS);
  };
  const closeAll = useCallback(() => {
    cancelClose();
    setOpenTrade(null);
    setMobileOpen(false);
  }, []);

  // Escape closes any open menu; a click outside closes the desktop drop-down.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focused = document.activeElement;
      const mobileHadFocus = mobilePanelRef.current?.contains(focused) ?? false;
      // In a desktop drop-down, focus goes back to the arrow that opened it.
      const desktopItem = focused instanceof HTMLElement ? focused.closest<HTMLElement>("[data-trade-item]") : null;
      closeAll();
      if (mobileHadFocus) menuButtonRef.current?.focus();
      else desktopItem?.querySelector<HTMLButtonElement>(".nav-split-toggle")?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenTrade(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [closeAll]);

  // While the phone menu is open the page behind it neither scrolls nor takes focus,
  // so keyboard and screen reader users stay inside the menu.
  useEffect(() => {
    if (!mobileOpen) return;
    const background = Array.from(document.body.children).filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && !element.contains(navRef.current) && !element.inert,
    );
    document.body.style.overflow = "hidden";
    background.forEach((element) => {
      element.inert = true;
    });
    return () => {
      document.body.style.overflow = "";
      background.forEach((element) => {
        element.inert = false;
      });
    };
  }, [mobileOpen]);

  // Turning a tablet to landscape can hide the phone menu while it is open; close it then,
  // or the page behind would stay locked.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_NAV_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => cancelClose, []);

  return (
    <nav ref={navRef} aria-label="Main" className="flex items-center gap-2">
      {/* ---------- Desktop ---------- */}
      <ul className="hidden items-center gap-1 nav:flex">
        {trades.map((trade) => {
          const panelId = `${baseId}-${trade.slug}`;
          const isOpen = openTrade === trade.slug;
          return (
            <li
              key={trade.slug}
              className="relative"
              data-trade-item
              // Only a real mouse opens on hover: on a touch screen the first tap must follow the link.
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                cancelClose();
                if (!isOpen) hoverOpened.current = trade.slug;
                setOpenTrade(trade.slug);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") scheduleClose();
              }}
              // Tabbing out of a drop-down closes it, so it never sits open over the page.
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenTrade(null);
              }}
            >
              <div className="nav-split" data-open={isOpen}>
                <Link href={`/${trade.slug}`} className="nav-split-link" onClick={closeAll}>
                  {trade.name}
                </Link>
                <button
                  type="button"
                  className="nav-split-toggle"
                  aria-label={`${trade.name} services menu`}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  onClick={() => {
                    const openedByHover = hoverOpened.current === trade.slug;
                    hoverOpened.current = null;
                    if (isOpen && openedByHover) return;
                    setOpenTrade(isOpen ? null : trade.slug);
                  }}
                >
                  <Chevron />
                </button>
              </div>
              {isOpen ? (
                <div
                  id={panelId}
                  className="nav-panel absolute left-1/2 top-full z-50 w-[min(44rem,calc(100vw-3rem))] -translate-x-1/2 pt-3"
                >
                  <div className="card grid max-h-[calc(100svh-var(--header-h)-1.5rem)] grid-cols-[minmax(0,1fr)_14rem] overflow-hidden p-0 shadow-(--shadow-lift)">
                    <ul className="grid grid-cols-2 content-start gap-1 overflow-y-auto overscroll-contain p-3">
                      {trade.services.map((service) => (
                        <li key={service.href}>
                          <Link href={service.href} className="nav-item" onClick={closeAll}>
                            <span>
                              <span className="block font-semibold leading-snug">{service.title}</span>
                              <span className="mt-0.5 block text-sm text-muted">{service.blurb}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col bg-tint p-6">
                      <TradeIcon slug={trade.slug} className="icon-tile bg-page p-2.5" />
                      <p className="mt-4 font-display text-lg font-semibold">{trade.name}</p>
                      <p className="mt-2 text-sm text-muted">{trade.intro}</p>
                      <Link href={`/${trade.slug}`} className="text-link mt-auto pt-5 text-sm" onClick={closeAll}>
                        All {trade.name} services <Arrow />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
        <li>
          <Link href="/about" className="nav-trigger" onClick={closeAll}>
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" className="nav-trigger" onClick={closeAll}>
            Contact
          </Link>
        </li>
      </ul>

      <a href={phone.href} className="hidden font-semibold text-brand-strong xl:inline">
        {phone.display}
      </a>
      <Link href="/contact" className="btn btn-primary btn-sm hidden nav:inline-flex">
        Get a quote <Arrow />
      </Link>

      {/* ---------- Phone ---------- */}
      <button
        ref={menuButtonRef}
        type="button"
        className="btn btn-outline btn-sm nav:hidden"
        aria-expanded={mobileOpen}
        aria-controls={`${baseId}-mobile`}
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? "Close" : "Menu"}
      </button>

      {mobileOpen ? (
        <div
          ref={mobilePanelRef}
          id={`${baseId}-mobile`}
          className="nav-panel fixed inset-x-0 bottom-0 top-(--header-h) z-50 overflow-y-auto border-t border-line bg-page nav:hidden"
        >
          <div className="wrap py-4">
            <ul className="grid gap-2">
              {trades.map((trade) => {
                const expanded = mobileTrade === trade.slug;
                const listId = `${baseId}-m-${trade.slug}`;
                return (
                  <li key={trade.slug} className="card overflow-hidden shadow-none">
                    <div className="flex items-stretch">
                      <Link
                        href={`/${trade.slug}`}
                        className="flex flex-1 items-center gap-3 p-4 font-display text-lg font-semibold"
                        onClick={closeAll}
                      >
                        <TradeIcon slug={trade.slug} className="icon-tile size-10 p-2" />
                        {trade.name}
                      </Link>
                      <button
                        type="button"
                        className="grid w-16 place-items-center border-l border-line text-brand-strong"
                        aria-label={`${trade.name} services menu`}
                        aria-expanded={expanded}
                        aria-controls={expanded ? listId : undefined}
                        onClick={() => setMobileTrade(expanded ? null : trade.slug)}
                      >
                        <span className={`transition-transform ${expanded ? "rotate-180" : ""}`}>
                          <Chevron />
                        </span>
                      </button>
                    </div>
                    {expanded ? (
                      <ul id={listId} className="border-t border-line bg-soft p-2">
                        {trade.services.map((service) => (
                          <li key={service.href}>
                            <Link href={service.href} className="nav-item" onClick={closeAll}>
                              <span>
                                <span className="block font-semibold">{service.title}</span>
                                <span className="block text-sm text-muted">{service.blurb}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href={`/${trade.slug}`} className="text-link px-3 py-3 text-sm" onClick={closeAll}>
                            All {trade.name} services <Arrow />
                          </Link>
                        </li>
                      </ul>
                    ) : null}
                  </li>
                );
              })}
              <li>
                <Link href="/about" className="card block p-4 font-display text-lg font-semibold shadow-none" onClick={closeAll}>
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="card block p-4 font-display text-lg font-semibold shadow-none" onClick={closeAll}>
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mt-6 grid gap-3">
              <a href={phone.href} className="btn btn-outline">
                Call {phone.display}
              </a>
              <Link href="/contact" className="btn btn-primary" onClick={closeAll}>
                Get a quote <Arrow />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
