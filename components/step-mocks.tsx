import {
  Check,
  ChevronRight,
  Mail,
  MessageCircle,
  Plus,
  ReceiptText,
  Send,
  Smartphone,
} from "lucide-react";
import { QrGlyph } from "@/components/ui/qr-glyph";

function MockFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-card">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-line bg-surface-muted/60 px-4 py-2.5">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-line-strong" />
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
          {label}
        </span>
        <span className="justify-self-end rounded-full bg-tint px-2 py-[3px] text-[8px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
          Sample
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-ink-faint">
        {label}
      </p>
      <div className="mt-1 rounded-lg border border-line bg-ground px-3 py-2.5 text-[12px] text-ink">
        {value}
      </div>
    </div>
  );
}

function PrimaryPill({
  children,
  icon = false,
}: {
  children: React.ReactNode;
  icon?: boolean;
}) {
  return (
    <div className="flex min-h-10 items-center justify-center gap-2 rounded-full bg-accent px-4 text-[12px] font-medium text-on-accent">
      {children}
      {icon ? (
        <Send aria-hidden="true" className="size-3.5" />
      ) : null}
    </div>
  );
}

export function RegisterMock() {
  return (
    <MockFrame label="Finisot EFD">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-[19px] font-medium leading-tight">
            Business details
          </p>
          <p className="mt-1 text-[11px] text-ink-soft">
            One registration, then you can sell.
          </p>
        </div>
        <span className="rounded-full border border-line px-2 py-1 text-[9px] text-ink-faint">
          1 of 2
        </span>
      </div>

      <div className="mt-4 grid gap-2.5">
        <Field label="Business name" value="Kilimanjaro Coffee House" />
        <div className="grid grid-cols-2 gap-2.5">
          <Field label="TIN" value="000-000-000" />
          <Field label="Region" value="Arusha" />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-tint p-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
          <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-[11px] font-medium text-ink">
            Business registered
          </p>
          <p className="text-[10px] text-ink-soft">Ready to add your items</p>
        </div>
      </div>

      <div className="mt-3">
        <PrimaryPill>Continue</PrimaryPill>
      </div>
    </MockFrame>
  );
}

export function IssueMock() {
  const items = [
    { name: "Chapati", qty: "2", price: "4,000" },
    { name: "Coffee", qty: "1", price: "2,500" },
    { name: "Mango juice", qty: "1", price: "3,500" },
  ];

  return (
    <MockFrame label="Finisot EFD">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-serif text-[19px] font-medium leading-tight">
            New receipt
          </p>
          <p className="mt-1 text-[11px] text-ink-soft">
            Kilimanjaro Coffee House
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[9px] text-ink-faint">
          <ReceiptText aria-hidden="true" className="size-3" />
          #S-0021
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-ground px-3 py-2.5"
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-surface text-[10px] font-medium text-ink-soft">
              {item.qty}
            </span>
            <span className="flex-1 text-[11px] text-ink">{item.name}</span>
            <span className="text-[11px] tabular-nums text-ink-soft">
              {item.price}
            </span>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-line-strong px-3 py-2 text-[10px] text-ink-faint">
          <Plus aria-hidden="true" className="size-3.5" />
          Add item
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
        <div>
          <p className="text-[9px] uppercase tracking-[0.12em] text-ink-faint">
            Total
          </p>
          <p className="font-serif text-[17px] font-medium">TZS 10,000</p>
        </div>
        <div className="text-right">
          <p className="text-[9px] uppercase tracking-[0.12em] text-ink-faint">
            VAT included
          </p>
          <p className="text-[11px] text-ink-soft">Ready to send</p>
        </div>
      </div>

      <div className="mt-3">
        <PrimaryPill icon>Issue receipt</PrimaryPill>
      </div>
    </MockFrame>
  );
}

export function AcceptedMock() {
  return (
    <MockFrame label="Finisot EFD">
      <div className="flex flex-col items-center text-center">
        <span className="grid size-11 place-items-center rounded-full bg-tint text-accent ring-4 ring-tint/60">
          <Check aria-hidden="true" className="size-6" strokeWidth={2.5} />
        </span>
        <p className="mt-3 font-serif text-[20px] font-medium">
          Receipt accepted
        </p>
        <p className="mt-1 text-[11px] text-ink-soft">
          TRA confirmed this sale.
        </p>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-line bg-ground p-3">
        <div className="rounded-lg border border-line bg-surface p-1.5">
          <QrGlyph className="size-[58px]" />
        </div>
        <div className="min-w-0">
          <p className="text-[9px] uppercase tracking-[0.12em] text-ink-faint">
            Verification code
          </p>
          <p className="mt-1 text-[14px] font-semibold tracking-[0.04em] text-ink">
            SAMPLE-8F2K-91Q
          </p>
          <p className="mt-1 text-[10px] text-ink-soft">
            Now printed on the receipt.
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-tint px-3 py-2.5 text-[10px] font-medium text-accent-strong">
        <span className="flex items-center gap-2">
          <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
          Code and QR created
        </span>
        <span className="text-[8.5px] uppercase tracking-[0.1em]">
          Sample
        </span>
      </div>
    </MockFrame>
  );
}

export function ShareMock() {
  const channels = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      detail: "+255 000 000 000",
    },
    { icon: Smartphone, title: "SMS", detail: "Same number" },
    { icon: Mail, title: "Email", detail: "customer@example.com" },
  ];

  return (
    <MockFrame label="Finisot EFD">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-[19px] font-medium leading-tight">
            Share the receipt
          </p>
          <p className="mt-1 text-[11px] text-ink-soft">
            Send it while the customer is still there.
          </p>
        </div>
        <span className="rounded-full bg-tint px-2 py-1 text-[9px] font-medium text-accent-strong">
          Accepted
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {channels.map((channel) => (
          <div
            key={channel.title}
            className="flex min-h-11 items-center gap-2.5 rounded-xl border border-line bg-ground px-2.5 py-2"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-surface text-ink-soft">
              <channel.icon aria-hidden="true" className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-ink">
                {channel.title}
              </p>
              <p className="truncate text-[9px] text-ink-faint">
                {channel.detail}
              </p>
            </div>
            <ChevronRight
              aria-hidden="true"
              className="size-3.5 text-ink-faint"
            />
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-band px-3 py-2.5 text-on-dark">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-bright text-band">
          <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
        </span>
        <div className="flex-1">
          <p className="text-[10px] font-medium">Daily Z-report sent</p>
          <p className="text-[9px] text-on-dark/65">Automatically, end of day</p>
        </div>
        <span className="text-[8px] uppercase tracking-[0.1em] text-on-dark/60">
          Sample
        </span>
      </div>
    </MockFrame>
  );
}

export const stepMocks = [RegisterMock, IssueMock, AcceptedMock, ShareMock];
