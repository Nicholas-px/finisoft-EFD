"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { LogoLink } from "@/components/ui/logo";
import { navLinks } from "@/lib/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    function closeMenu() {
      setMenuOpen(false);
    }

    function onResize() {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", closeMenu, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", closeMenu);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-ground/85 backdrop-blur-md">
      <div className="container-page flex h-[72px] items-center justify-between gap-4 sm:h-20">
        <LogoLink />

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-md py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="#get-started" className="min-h-11 px-5">
            Get started
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink/25 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-ground lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="container-page py-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center justify-between rounded-xl px-2 text-[15px] font-medium text-ink transition-colors hover:bg-tint"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-ink-faint"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink
              href="#get-started"
              size="large"
              className="mt-3 w-full"
              onClick={() => setMenuOpen(false)}
            >
              Get started
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
