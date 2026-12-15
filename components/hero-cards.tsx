import { Check, FileText, ShieldCheck, TrendingUp } from "lucide-react";
import { QrGlyph } from "@/components/ui/qr-glyph";
import { cn } from "@/lib/utils";

function SampleChip() {
  return (
    <span className="rounded-full bg-tint px-2 py-[3px] text-[8.5px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
      Sample
    </span>
  );
}

function CardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[22px] border border-line bg-surface p-4 shadow-soft",
        className,
      )}
    >
      {children}
    </div>
  );
}

function HeroCard({
  children,
  className,
  tilt,
  delay = 0,
  slow = false,
}: {
  children: React.ReactNode;
  className?: string;
  tilt: number;
  delay?: number;
  slow?: boolean;
}) {
  return (
    <div className={cn("absolute", className)}>
      <div
        className="hero-card-fade"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div style={{ transform: `rotate(${tilt}deg)` }}>
          <div
            className={slow ? "hero-float-slow" : "hero-float"}
            style={{ animationDelay: `${delay + 250}ms` }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReceiptCard() {
  return (
    <CardShell className="w-[232px]">
      <div className="flex items-center justify-between">
        <span className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
          Digital receipt
        </span>
        <SampleChip />
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="font-serif text-[15px] font-medium leading-tight">
            Kilimanjaro Coffee
          </p>
          <p className="mt-0.5 text-[9px] text-ink-faint">
            Arusha · TIN 000-000-000
          </p>
        </div>
        <FileText aria-hidden="true" className="size-4 text-ink-faint" />
      </div>

      <div className="my-3 border-t border-dashed border-line-strong" />

      <div className="space-y-1.5 text-[10px]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-ink-soft">Chapati × 2</span>
          <span className="tabular-nums text-ink">4,000</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-ink-soft">Coffee × 1</span>
          <span className="tabular-nums text-ink">2,500</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-ink-soft">Mango juice × 1</span>
          <span className="tabular-nums text-ink">3,500</span>
        </div>
      </div>

      <div className="my-3 border-t border-line" />

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
            Total
          </p>
          <p className="mt-0.5 font-serif text-[19px] font-medium leading-none">
            TZS 10,000
          </p>
          <p className="mt-1 text-[8.5px] text-ink-faint">VAT included</p>
        </div>
        <div className="rounded-lg border border-line bg-ground p-1">
          <QrGlyph className="size-[52px]" />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-tint px-2 py-1 text-[9px] font-medium text-accent-strong">
          <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
          Accepted
        </span>
        <span className="text-[8px] uppercase tracking-[0.12em] text-ink-faint">
          #Sample-0021
        </span>
      </div>
    </CardShell>
  );
}

function SalesCard() {
  const bars = [34, 52, 40, 68, 56, 88, 62];

  return (
    <CardShell className="w-[224px]">
      <div className="flex items-center justify-between">
        <span className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
          Today&apos;s sales
        </span>
        <SampleChip />
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <p className="font-serif text-[15px] font-medium">Today, by hour</p>
        <TrendingUp aria-hidden="true" className="size-4 text-accent" />
      </div>

      <div className="mt-4 flex h-[76px] items-end gap-1.5" aria-hidden="true">
        {bars.map((height, index) => (
          <div key={index} className="flex h-full flex-1 items-end">
            <div
              className={cn(
                "bar-grow w-full rounded-full",
                index === 5 ? "bg-accent" : "bg-tint-strong",
              )}
              style={{
                height: `${height}%`,
                animationDelay: `${400 + index * 60}ms`,
              }}
            />
          </div>
        ))}
      </div>

      <div
        className="mt-2 flex justify-between px-0.5 text-[7.5px] uppercase tracking-wide text-ink-faint"
        aria-hidden="true"
      >
        {["8a", "10a", "12p", "2p", "4p", "6p", "8p"].map((hour) => (
          <span key={hour} className="w-full text-center">
            {hour}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-line pt-2">
        <span className="text-[8.5px] text-ink-faint">Sample data</span>
        <span className="inline-flex items-center gap-1 text-[8.5px] font-medium text-accent">
          <span className="soft-pulse size-1.5 rounded-full bg-accent" />
          Today
        </span>
      </div>
    </CardShell>
  );
}

function ChecklistCard() {
  const items = [
    "Business registered",
    "Device token active",
    "Receipt accepted",
  ];

  return (
    <CardShell className="w-[228px]">
      <div className="flex items-center justify-between">
        <span className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
          TRA connection
        </span>
        <SampleChip />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-full bg-tint text-accent">
          <ShieldCheck aria-hidden="true" className="size-4" />
        </span>
        <p className="font-serif text-[15px] font-medium">Connection ready</p>
      </div>

      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-[10px]">
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-tint text-accent">
              <Check aria-hidden="true" className="size-2.5" strokeWidth={3} />
            </span>
            <span className="text-ink-soft">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 rounded-lg bg-ground px-2.5 py-2 text-[8.5px] text-ink-faint">
        Sample connection status
      </div>
    </CardShell>
  );
}

function ZReportCard() {
  const rows = ["Receipts matched", "VAT ready", "Submitted to TRA"];

  return (
    <CardShell className="w-[234px]">
      <div className="flex items-center justify-between">
        <span className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
          Daily Z-report
        </span>
        <SampleChip />
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-2">
        <div>
          <p className="font-serif text-[16px] font-medium leading-tight">
            Today&apos;s close
          </p>
          <p className="mt-0.5 text-[9px] text-ink-faint">Sample · 21:00</p>
        </div>
        <span className="rounded-full bg-ground px-2 py-1 text-[8px] font-medium uppercase tracking-[0.12em] text-ink-soft">
          Auto
        </span>
      </div>

      <ul className="mt-3 space-y-2">
        {rows.map((row) => (
          <li
            key={row}
            className="flex items-center justify-between gap-2 text-[10px]"
          >
            <span className="text-ink-soft">{row}</span>
            <Check
              aria-hidden="true"
              className="size-3.5 text-accent"
              strokeWidth={2.5}
            />
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-tint px-2.5 py-2 text-[9px] font-medium text-accent-strong">
        <Check aria-hidden="true" className="size-3" strokeWidth={3} />
        Sent automatically
      </div>
    </CardShell>
  );
}

export function HeroCards() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden select-none xl:block"
    >
      <HeroCard className="left-0 top-8" tilt={-5} delay={120}>
        <ReceiptCard />
      </HeroCard>

      <HeroCard
        className="bottom-10 left-4"
        tilt={4.5}
        delay={260}
        slow
      >
        <SalesCard />
      </HeroCard>

      <HeroCard className="right-0 top-12" tilt={5.5} delay={200}>
        <ChecklistCard />
      </HeroCard>

      <HeroCard
        className="bottom-8 right-3"
        tilt={-4.5}
        delay={340}
        slow
      >
        <ZReportCard />
      </HeroCard>
    </div>
  );
}
