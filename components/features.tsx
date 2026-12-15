import {
  BarChart3,
  CalendarCheck,
  Code2,
  QrCode,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
  tags?: string[];
};

const features: Feature[] = [
  {
    icon: Smartphone,
    title: "Works on any device",
    body: "Issue from a phone, tablet or computer. No dedicated till, no installation day.",
  },
  {
    icon: QrCode,
    title: "Verification code and QR",
    body: "Every receipt carries the code and QR your customer can use to check it.",
  },
  {
    icon: CalendarCheck,
    title: "Automatic daily Z-report",
    body: "The close of day happens without you. Your Z-report is prepared and sent.",
  },
  {
    icon: Users,
    title: "Branches and team roles",
    body: "Give each person the access they need, from the counter to the accountant.",
    tags: ["Owner", "Manager", "Cashier", "Accountant"],
  },
  {
    icon: BarChart3,
    title: "Sales and VAT reports",
    body: "See what sold and what you collected, then export when your accountant asks.",
  },
  {
    icon: Code2,
    title: "API and sandbox",
    body: "Connect your POS or accounting software. Test safely before you go live.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-b border-line bg-ground py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                Features
              </p>
              <h2 className="mt-4 max-w-[520px] text-[2.3rem] leading-[1.08] sm:text-[2.8rem] lg:text-[3.15rem]">
                The essentials, already handled.
              </h2>
            </div>
            <p className="max-w-[430px] text-[15px] leading-[1.7] text-ink-soft lg:justify-self-end lg:pb-2">
              Built so compliance feels like a normal part of selling, not a
              separate job at the end of the day.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full"
            >
              <article className="group flex h-full flex-col rounded-[26px] border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-card">
                <span className="grid size-11 place-items-center rounded-2xl bg-tint text-accent">
                  <feature.icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-serif text-[21px] leading-tight">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.7] text-ink-soft">
                  {feature.body}
                </p>

                {feature.tags ? (
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {feature.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-ground px-2.5 py-1 text-[10px] font-medium text-ink-soft"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
