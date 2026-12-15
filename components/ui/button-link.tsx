import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-on-accent hover:bg-accent-strong focus-visible:outline-accent",
  secondary:
    "border border-line-strong bg-surface text-ink hover:border-ink/30 hover:bg-surface-muted focus-visible:outline-accent",
  light:
    "bg-accent-bright text-band hover:bg-[#a7ead7] focus-visible:outline-on-dark",
  "outline-light":
    "border border-on-dark/25 text-on-dark hover:bg-on-dark/10 focus-visible:outline-on-dark",
};

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: ButtonVariant;
  size?: "default" | "large";
};

export function ButtonLink({
  variant = "primary",
  size = "default",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors duration-200",
        size === "large" && "min-h-12 px-7 text-base",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
