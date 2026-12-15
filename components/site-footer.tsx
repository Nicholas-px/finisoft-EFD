import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ground">
      <div className="container-page pb-8 pt-14 sm:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.7fr_0.85fr_0.9fr] lg:gap-8">
          <div>
            <Link
              href="#top"
              className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-accent"
            >
              <Logo />
            </Link>
            <p className="mt-5 max-w-[300px] text-[13px] leading-[1.7] text-ink-soft">
              Digital EFD receipts for Tanzanian businesses. Issue from any
              device, and let the daily report take care of itself.
            </p>
            <p className="mt-5 flex items-start gap-2 text-[13px] text-ink-soft">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-ink-faint"
              />
              <span>{site.addressDisplay}</span>
            </p>
          </div>

          <nav aria-label="Footer product links">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              Product
            </h2>
            <ul className="mt-4 space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-11 items-center rounded-md text-[13px] text-ink-soft transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer contact links">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              Contact
            </h2>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex min-h-11 items-center gap-2 rounded-md text-[13px] text-ink-soft transition-colors hover:text-accent"
                >
                  <Phone aria-hidden="true" className="size-3.5 text-ink-faint" />
                  <span className="sr-only">Call </span>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="flex min-h-11 items-center gap-2 rounded-md text-[13px] text-ink-soft transition-colors hover:text-accent"
                >
                  <Mail aria-hidden="true" className="size-3.5 text-ink-faint" />
                  <span className="sr-only">Email </span>
                  {site.emailDisplay}
                </a>
              </li>
              <li>
                <a
                  href="#get-started"
                  className="flex min-h-11 items-center rounded-md text-[13px] font-medium text-accent transition-colors hover:text-accent-strong"
                >
                  Get started
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              Compliance
            </h2>
            <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-soft">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent"
              />
              <span>
                TRA approval details:
                <span className="mt-0.5 block text-ink">
                  {site.approvalDisplay}
                </span>
              </span>
            </p>
            <p className="mt-3 text-[11.5px] leading-relaxed text-ink-faint">
              Sample screens and sample amounts on this page are for
              illustration only.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-ink-faint">
            © {year} Finisot EFD. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full text-[11.5px] font-medium text-ink-soft transition-colors hover:text-accent sm:self-auto"
          >
            Back to top
            <span className="grid size-7 place-items-center rounded-full border border-line bg-surface">
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
