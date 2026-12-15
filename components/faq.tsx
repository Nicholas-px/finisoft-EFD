"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const faqs = [
  {
    question: "What is an EFD or VFD?",
    answer:
      "EFD stands for Electronic Fiscal Device. A VFD is the virtual version: software that sends a sale to TRA and gives your customer a receipt with a verification code and QR. You use it on a phone, tablet or computer.",
  },
  {
    question: "Do I need to buy any hardware?",
    answer:
      "Not with Finisot EFD. The service is software. You register your business once, then use the device you already have. No receipt machine is required to issue a digital receipt.",
  },
  {
    question: "How fast can I issue a receipt?",
    answer:
      "Once your business is registered and your items are added, a sale takes a few taps. The TRA response appears in the app before you share the receipt with your customer.",
  },
  {
    question: "Is my business data safe?",
    answer:
      "Your account is protected by a password, and team access is limited by role. Sales data is sent over an encrypted connection. Ask us for the current security and data-processing details before you sign up.",
  },
  {
    question: "Can I connect my POS or accounting software?",
    answer:
      "Yes. Use the Finisot EFD API to connect a POS or accounting system, with a sandbox for testing. If you do not have a developer, you can still issue receipts from the dashboard.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-line bg-ground py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              FAQ
            </p>
            <h2 className="mt-4 text-[2.3rem] leading-[1.08] sm:text-[2.8rem] lg:text-[3.15rem]">
              Questions, answered plainly.
            </h2>
            <p className="mt-4 max-w-[380px] text-[15px] leading-[1.7] text-ink-soft">
              The short answers to what most businesses ask before they start.
            </p>

            <div className="mt-8 rounded-[26px] border border-line bg-surface p-5">
              <p className="font-serif text-[19px] leading-snug">
                Still deciding?
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
                Ask us anything. A person will answer, not a script.
              </p>
              <ButtonLink
                href={site.emailHref}
                variant="secondary"
                className="mt-4 w-full"
              >
                Talk to us
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border-t border-line">
              {faqs.map((faq, index) => {
                const open = openIndex === index;

                return (
                  <div key={faq.question} className="border-b border-line">
                    <h3>
                      <button
                        type="button"
                        id={`faq-trigger-${index}`}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() =>
                          setOpenIndex(open ? null : index)
                        }
                        className="flex min-h-[68px] w-full items-center justify-between gap-4 rounded-full px-3 py-4 text-left text-[15.5px] font-medium text-ink transition-colors hover:bg-tint/50 hover:text-accent"
                      >
                        {faq.question}
                        <span
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-200",
                            open
                              ? "border-accent bg-accent text-on-accent"
                              : "border-line-strong bg-surface text-ink-soft",
                          )}
                        >
                          <Plus
                            aria-hidden="true"
                            className={cn(
                              "size-4 transition-transform duration-300",
                              open && "rotate-45",
                            )}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      aria-hidden={!open}
                      inert={!open}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out",
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[560px] px-3 pb-5 pr-10 text-[14px] leading-[1.75] text-ink-soft">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
