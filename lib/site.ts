/**
 * Replace every value marked PLACEHOLDER before going live.
 * Keeping contact details in one file avoids missed placeholders.
 */
export const site = {
  name: "Finisot EFD",
  phoneDisplay: "[YOUR PHONE]",
  phoneHref: "tel:+255000000000",
  emailDisplay: "[YOUR EMAIL]",
  emailHref: "mailto:hello@finisot.example",
  startHref:
    "mailto:hello@finisot.example?subject=Getting%20started%20with%20Finisot%20EFD",
  addressDisplay: "[ADDRESS]",
  approvalDisplay: "[TRA APPROVAL DETAILS]",
  hours: "Monday to Saturday, business hours",
} as const;

export const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
] as const;
