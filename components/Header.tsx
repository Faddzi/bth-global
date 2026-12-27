"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { catalog, withBase } from "@/lib/catalog";

export default function Header() {
  const [menu, setMenu] = useState(false); // desktop products menu
  const [drawer, setDrawer] = useState(false); // mobile drawer
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointer = useRef("");

  // Desktop: the menu opens on hover too. A short delay lets the pointer
  // cross the gap between the button and the panel without it closing.
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(true);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setMenu(false), 250);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setDrawer(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 md:h-20 md:px-8">
        <Link href="/" className="shrink-0" aria-label="BTH Global home">
          <img src={withBase("/brand/logo-lockup.png")} alt="BTH Global" width={563} height={120} className="h-8 w-auto md:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <div ref={menuRef} className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="products-menu"
              onPointerDown={(e) => (lastPointer.current = e.pointerType)}
              onClick={() => {
                // With a mouse, hover already opened it, so a click keeps it open.
                if (lastPointer.current === "mouse") setMenu(true);
                else setMenu((v) => !v);
                lastPointer.current = "";
              }}
              className="flex items-center gap-1.5 py-2 text-[15px] font-medium text-ink hover:text-teal-deep"
            >
              Products
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" className={menu ? "rotate-180" : ""}>
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {menu && (
              <div id="products-menu" className="fixed inset-x-0 top-20 border-b border-line bg-paper shadow-[0_12px_24px_-16px_rgba(0,0,0,0.25)]">
                <div className="mx-auto grid max-w-[1440px] grid-cols-4 gap-x-8 gap-y-8 px-8 py-10">
                  {catalog.map((c) => (
                    <div key={c.slug}>
                      <Link href={`/products/${c.slug}/`} onClick={() => setMenu(false)} className="font-display text-2xl font-semibold text-ink hover:text-teal-deep">
                        {c.name}
                      </Link>
                      {c.groups.length > 1 && (
                        <ul className="mt-2 space-y-1">
                          {c.groups.map((g) => (
                            <li key={g.slug}>
                              <Link href={`/products/${c.slug}/#${g.slug}`} onClick={() => setMenu(false)} className="text-[15px] text-muted hover:text-teal-deep">
                                {g.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/about/" className="py-2 text-[15px] font-medium text-ink hover:text-teal-deep">
            About
          </Link>
          <Link href="/contact/" className="py-2 text-[15px] font-medium text-ink hover:text-teal-deep">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact/" className="hidden bg-teal-deep px-5 py-3 text-[15px] font-medium text-white hover:bg-ink sm:inline-block">
            Send an enquiry
          </Link>
          <button
            type="button"
            className="-mr-2 p-2 lg:hidden"
            aria-expanded={drawer}
            aria-controls="mobile-menu"
            aria-label={drawer ? "Close menu" : "Open menu"}
            onClick={() => setDrawer((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              {drawer ? (
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" />
              ) : (
                <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.6" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {drawer && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-paper px-4 pb-28 pt-4 lg:hidden">
          <p className="pb-2 text-sm font-medium text-muted">Products</p>
          <ul className="divide-y divide-line border-y border-line">
            {catalog.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}/`} onClick={() => setDrawer(false)} className="block py-3.5 font-display text-2xl font-semibold">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-1">
            <li>
              <Link href="/about/" onClick={() => setDrawer(false)} className="block py-2 text-lg">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact/" onClick={() => setDrawer(false)} className="block py-2 text-lg">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
