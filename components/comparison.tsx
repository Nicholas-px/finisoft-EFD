import { Check, Minus, Printer, ReceiptText } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const features = [
  {
    label: "Hardware cost",
    finisot: "No receipt machine to buy.",
    machine: "Buy, install and maintain a device.",
  },
  {
    label: "Portability",
    finisot: "Phone, tablet or computer.",
    machine: "Fixed at the counter.",
  },
  {
    label: "Daily report",
    finisot: "Z-report sent automatically.",
    machine: "End-of-day routine you manage.",
  },
  {
    label: "Reporting",
    finisot: "Sales, VAT and exports, plus API.",
    machine: "Tied to the device and its printer.",
  },
];

function ComparisonRow({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive: boolean;
}) {
  return (
    <li className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3">
        <span
          className={
            positive
              ? "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-tint text-accent"
              : "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-surface-muted text-ink-faint"
          }
        >
          {positive ? (
            <Check aria-hidden="true" className="size-3" strokeWidth={2.8} />
          ) : (
            <Minus aria-hidden="true" className="size-3" strokeWidth={2.5} />
          )}
        </span>
        <div>
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
            {label}
          </p>
          <p className="mt-1 text-[13.5px] leading-snug text-ink">{value}</p>
        </div>
      </div>
    </li>
  );
}

export function Comparison() {
  return (
    <section
      id="compare"
      className="border-b border-line bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-[640px] text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Compare
            </p>
            <h2 className="mt-4 text-[2.3rem] leading-[1.08] sm:text-[2.8rem] lg:text-[3.15rem]">
              A receipt machine, without the machine.
            </h2>
            <p className="mx-auto mt-4 max-w-[480px] text-[15px] leading-[1.7] text-ink-soft">
              Same job, much lighter setup. Here is the everyday difference.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-[900px] gap-4 md:grid-cols-2 md:gap-6">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-accent/30 bg-surface p-6 shadow-card ring-1 ring-accent/10 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 size-32 rounded-bl-full bg-tint/60"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand text-on-dark">
                    <ReceiptText aria-hidden="true" className="size-[18px]" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                      Finisot EFD
                    </p>
                    <h3 className="mt-0.5 font-serif text-[21px] leading-none">
                      Digital EFD
                    </h3>
                  </div>
                </div>
                <span className="rounded-full bg-tint px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
                  Software
                </span>
              </div>

              <ul className="relative mt-6 flex-1">
                {features.map((feature) => (
                  <ComparisonRow
                    key={feature.label}
                    label={feature.label}
                    value={feature.finisot}
                    positive
                  />
                ))}
              </ul>

              <p className="relative mt-6 flex items-center gap-2 rounded-full bg-tint px-4 py-2.5 text-[11px] font-medium text-accent-strong">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                Nothing extra to plug in
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-[28px] border border-line bg-ground p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-ink-soft">
                    <Printer aria-hidden="true" className="size-[18px]" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                      Physical EFD
                    </p>
                    <h3 className="mt-0.5 font-serif text-[21px] leading-none">
                      Machine at the till
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  Hardware
                </span>
              </div>

              <ul className="mt-6 flex-1">
                {features.map((feature) => (
                  <ComparisonRow
                    key={feature.label}
                    label={feature.label}
                    value={feature.machine}
                    positive={false}
                  />
                ))}
              </ul>

              <p className="mt-6 rounded-full border border-line bg-surface px-4 py-2.5 text-[11px] text-ink-faint">
                One more device to look after
              </p>
            </div>
          </Reveal>
        </div>

        <p className="mx-auto mt-7 max-w-[590px] text-center text-[11.5px] leading-relaxed text-ink-faint">
          A general guide to everyday differences. Requirements depend on your
          business and current TRA rules.
        </p>
      </div>
    </section>
  );
}
