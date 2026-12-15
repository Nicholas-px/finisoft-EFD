import { ArrowUpRight, Check, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroCards } from "@/components/hero-cards";

const assurances = [
  "No machine to buy",
  "Phone, tablet or computer",
  "Daily Z-report handled",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-ground"
    >
      <div
        aria-hidden="true"
        className="dot-field dot-field-fade pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="container-page relative">
        <div className="relative xl:min-h-[720px]">
          <HeroCards />

          <p className="sr-only">
            Illustrations show a sample digital receipt, a today&apos;s sales
            chart, a TRA connection checklist, and a daily Z-report summary.
          </p>

          <div className="relative z-10 mx-auto max-w-[600px] py-14 text-center sm:py-20 xl:flex xl:min-h-[720px] xl:flex-col xl:justify-center xl:py-24">
            <div className="hero-rise inline-flex items-center gap-2 self-center rounded-full border border-line bg-surface/80 px-3.5 py-2 text-[11px] font-medium tracking-[0.01em] text-ink-soft shadow-[0_1px_0_rgb(15_29_43/0.03)] backdrop-blur-sm sm:text-xs">
              <span className="size-1.5 rounded-full bg-accent" />
              Digital EFD receipts for Tanzanian businesses
            </div>

            <h1
              className="hero-rise mt-6 text-[2.7rem] leading-[1.03] text-ink sm:text-[3.5rem] lg:text-[3.95rem] xl:text-[4.2rem]"
              style={{ animationDelay: "80ms" }}
            >
              Issue tax receipts from{" "}
              <span className="italic text-accent">any device</span>, in
              seconds.
            </h1>

            <p
              className="hero-rise mx-auto mt-6 max-w-[500px] text-[16.5px] leading-[1.65] text-ink-soft sm:text-[17.5px]"
              style={{ animationDelay: "160ms" }}
            >
              No machine to buy. Register once, then issue from your phone or
              computer. We handle the TRA link and your daily report.
            </p>

            <div
              className="hero-rise mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "240ms" }}
            >
              <ButtonLink href="#get-started" size="large">
                Get started
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="secondary" size="large">
                <Play
                  aria-hidden="true"
                  className="size-4 fill-current text-accent"
                />
                See how it works
              </ButtonLink>
            </div>

            <ul
              className="hero-rise mx-auto mt-9 flex max-w-[470px] flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[12.5px] text-ink-soft sm:text-[13px]"
              style={{ animationDelay: "320ms" }}
            >
              {assurances.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check
                    aria-hidden="true"
                    className="size-3.5 text-accent"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p
              className="hero-rise mt-8 hidden text-[11px] tracking-wide text-ink-faint xl:block"
              style={{ animationDelay: "400ms" }}
            >
              Sample screens, shown for illustration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
