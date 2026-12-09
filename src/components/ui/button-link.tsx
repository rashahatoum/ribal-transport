import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  /** `inverse`: olive button with a gold arrow, for light surfaces such as the navbar. */
  variant?: "primary" | "inverse" | "outline";
  size?: "sm" | "md" | "lg";
  /** Trailing arrow that nudges right on hover. */
  arrow?: boolean;
};

const variants = { primary: "btn-primary", inverse: "btn-inverse", outline: "btn-outline" } as const;
const sizes = { sm: "btn-sm", md: "btn-md", lg: "btn-lg" } as const;
const arrowSizes = { sm: "size-4", md: "size-4", lg: "size-5" } as const;

/** A link styled as a button (see `btn` utilities in globals.css). Server Component. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cx("btn", variants[variant], sizes[size], arrow && "group", className)} {...props}>
      {children}
      {arrow && <ArrowRightIcon aria-hidden="true" weight="bold" className={cx("nudge-icon", arrowSizes[size], variant === "inverse" && "text-fg-accent-inverse")} />}
    </a>
  );
}
