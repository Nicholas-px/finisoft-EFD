import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section id="get-started" className="bg-band text-on-dark">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="relative overflow-hidden rounded-[32px] border border-on-dark/12 px-5 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="dot-field-dark pointer-events-none absolute inset-0 opacity-45"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-bright">
                Get started
              </p>
              <h2 className="mt-4 max-w-[580px] text-[2.35rem] leading-[1.06] text-on-dark sm:text-[3rem] lg:text-[3.35rem]">
                Your next receipt can come from the phone in your hand.
              </h2>
              <p className="mt-5 max-w-[470px] text-[15px] leading-[1.7] text-on-dark/70">
                Register once, add your items and start issuing. We handle the
                TRA link and the daily Z-report.
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={site.startHref} variant="light" size="large">
                  Get started
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </ButtonLink>
                <ButtonLink
                  href="#how-it-works"
                  variant="outline-light"
                  size="large"
                >
                  See how it works
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-[24px] border border-on-dark/15 bg-on-dark/[0.04] p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-on-dark/55">
                Talk to a person
              </p>

              <div className="mt-4 space-y-2">
                <a
                  href={site.phoneHref}
                  aria-label={`Call ${site.phoneDisplay}`}
                  className="flex min-h-12 items-center gap-3 rounded-2xl border border-on-dark/10 bg-on-dark/[0.03] px-3 transition-colors hover:bg-on-dark/[0.08]"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-on-dark/10 text-accent-bright">
                    <Phone aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-on-dark/50">
                      Call
                    </span>
                    <span className="block truncate text-[13px] text-on-dark">
                      {site.phoneDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-on-dark/40"
                  />
                </a>

                <a
                  href={site.emailHref}
                  aria-label={`Email ${site.emailDisplay}`}
                  className="flex min-h-12 items-center gap-3 rounded-2xl border border-on-dark/10 bg-on-dark/[0.03] px-3 transition-colors hover:bg-on-dark/[0.08]"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-on-dark/10 text-accent-bright">
                    <Mail aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-on-dark/50">
                      Email
                    </span>
                    <span className="block truncate text-[13px] text-on-dark">
                      {site.emailDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-on-dark/40"
                  />
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-on-dark/55">
                {site.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
