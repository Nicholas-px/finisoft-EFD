"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import {
  AcceptedMock,
  IssueMock,
  RegisterMock,
  ShareMock,
} from "@/components/step-mocks";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Register your business",
    description:
      "Add your business details once. We set up your connection to TRA so you can start issuing.",
    Mock: RegisterMock,
    alt: "Sample screen of a business registration form for Finisot EFD.",
  },
  {
    title: "Add items and issue",
    description:
      "Add your products and prices. Ring up a sale and issue the receipt in a few taps.",
    Mock: IssueMock,
    alt: "Sample screen of a new receipt with three items and a total.",
  },
  {
    title: "TRA confirms the receipt",
    description:
      "TRA confirms the sale. Your receipt gets a verification code and QR your customer can check.",
    Mock: AcceptedMock,
    alt: "Sample screen showing an accepted receipt, verification code and QR glyph.",
  },
  {
    title: "Share it and close the day",
    description:
      "Send the receipt by WhatsApp, SMS or email. The daily Z-report is sent automatically at close of day.",
    Mock: ShareMock,
    alt: "Sample screen for sharing a receipt, with a daily Z-report confirmation.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelInView = useInView(panelRef, { amount: 0.35 });
  const reduceMotion = mounted && prefersReducedMotion === true;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!panelInView || paused || reduceMotion) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [active, paused, panelInView, reduceMotion]);

  function selectStep(index: number) {
    setActive(index);
    setPaused(true);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % steps.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + steps.length) % steps.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = steps.length - 1;
    }

    if (next === null) return;

    event.preventDefault();
    setActive(next);
    setPaused(true);
    tabRefs.current[next]?.focus();
  }

  const activeStep = steps[active];
  const ActiveMock = activeStep.Mock;

  return (
    <section
      id="how-it-works"
      className="border-b border-line bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <div className="grid items-start gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              How it works
            </p>
            <h2 className="mt-4 text-[2.3rem] leading-[1.08] sm:text-[2.8rem] lg:text-[3.15rem]">
              Four steps from sale to receipt.
            </h2>
            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.7] text-ink-soft sm:text-base">
              No new machine and no new habits. This is the whole flow, from
              registering your business to closing the day.
            </p>

            <div
              role="tablist"
              aria-label="How Finisot EFD works"
              aria-orientation="vertical"
              className="mt-8 flex flex-col gap-2.5"
            >
              {steps.map((step, index) => {
                const selected = index === active;

                return (
                  <button
                    key={step.title}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`step-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="step-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectStep(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={cn(
                      "group flex min-h-[64px] w-full items-center gap-3.5 rounded-full border px-4 py-3 text-left transition-colors duration-200 sm:gap-4 sm:px-5",
                      selected
                        ? "border-accent/45 bg-tint text-ink"
                        : "border-line bg-surface text-ink-soft hover:border-line-strong hover:bg-ground hover:text-ink",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full border text-[12px] font-semibold tabular-nums transition-colors",
                        selected
                          ? "border-accent bg-accent text-on-accent"
                          : "border-line-strong bg-ground text-ink-soft group-hover:border-ink/25",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[14.5px] font-medium sm:text-[15px]">
                      {step.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 transition-transform duration-200",
                        selected
                          ? "translate-x-0 text-accent"
                          : "-translate-x-1 text-ink-faint opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-[11.5px] leading-relaxed text-ink-faint">
              The screens are interactive samples. Select a step to see it.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              ref={panelRef}
              role="tabpanel"
              id="step-panel"
              aria-labelledby={`step-tab-${active}`}
              tabIndex={0}
              className="relative flex min-h-[585px] flex-col overflow-hidden rounded-[30px] border border-line bg-ground p-4 focus-visible:outline-accent sm:min-h-[610px] sm:p-6"
            >
              <div
                aria-hidden="true"
                className="dot-field pointer-events-none absolute inset-0 opacity-40"
              />

              <div className="relative flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                      Step {String(active + 1).padStart(2, "0")} of 04
                    </p>
                    <h3 className="mt-2 font-serif text-[24px] leading-tight sm:text-[27px]">
                      {activeStep.title}
                    </h3>
                    <p className="mt-2 max-w-[420px] text-[13px] leading-relaxed text-ink-soft sm:text-[13.5px]">
                      {activeStep.description}
                    </p>
                  </div>

                  {reduceMotion ? (
                    <span
                      aria-hidden="true"
                      className="size-11 shrink-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPaused((value) => !value)}
                      aria-label={paused ? "Resume demo" : "Pause demo"}
                      title={paused ? "Resume demo" : "Pause demo"}
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                    >
                      {paused ? (
                        <Play aria-hidden="true" className="size-4" />
                      ) : (
                        <Pause aria-hidden="true" className="size-4" />
                      )}
                    </button>
                  )}
                </div>

                <p className="sr-only">{activeStep.alt}</p>

                <div
                  aria-hidden="true"
                  className="mt-5 flex flex-1 items-start"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      className="w-full"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{
                        duration: 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <ActiveMock />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-5 flex items-center gap-1.5">
                  {steps.map((step, index) => (
                    <span
                      key={step.title}
                      aria-hidden="true"
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors duration-300",
                        index <= active ? "bg-accent" : "bg-line-strong/60",
                      )}
                    />
                  ))}
                  <span className="ml-2 text-[10px] tabular-nums text-ink-faint">
                    {String(active + 1).padStart(2, "0")} / 04
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
