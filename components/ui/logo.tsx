import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="relative grid size-9 shrink-0 place-items-center rounded-[11px] bg-brand text-on-dark"
      >
        <span className="font-serif text-[19px] leading-none">F</span>
        <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent-bright" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[21px] font-medium tracking-[-0.01em]">
          Finisot
        </span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
          EFD · Tanzania
        </span>
      </span>
    </span>
  );
}

export function LogoLink() {
  return (
    <Link
      href="#top"
      className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-accent"
    >
      <Logo />
    </Link>
  );
}
