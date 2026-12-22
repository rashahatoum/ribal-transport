import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/cx";

type IconCardProps = {
  /** Decorative icon (rendered with `aria-hidden` by the caller). */
  icon: ReactNode;
  title: string;
  text: string;
  /** Heading level inside the surrounding section. */
  as?: "h3" | "h4";
  /**
   * `card`: raised panel with a ring (services). `plain`: no panel, a hairline
   * on top and the icon beside the text (lists of values or reasons).
   */
  variant?: "card" | "plain";
  /**
   * Makes the whole card a link (`card` variant): pass `href` and any other
   * anchor or `data-*` attributes. A corner arrow shows that it leads somewhere.
   */
  link?: ComponentPropsWithoutRef<"a"> & { [key: `data-${string}`]: string | undefined };
  /** Where the link leads, for screen readers only, e.g. "Request a quote". */
  linkHint?: string;
  className?: string;
};

/**
 * Icon badge, heading and a short text, for dark (inverse) surfaces: services,
 * reasons, values. Content comes in as props.
 */
export function IconCard({ icon, title, text, as: Heading = "h3", variant = "card", link, linkHint, className }: IconCardProps) {
  const isCard = variant === "card";
  const classes = cx(
    "flex gap-5",
    link && "group",
    isCard
      ? "relative rounded-panel bg-inverse-raised p-6 ring-1 ring-line-inverse transition-[box-shadow,transform] duration-(--duration-base) ease-out hover:ring-fg-accent-inverse/50 motion-safe:hover:-translate-y-0.5 lg:flex-col lg:gap-6 lg:p-7"
      : "border-t border-line-inverse pt-6",
    className,
  );
  const content = (
    <>
      <span
        className={cx(
          "grid shrink-0 place-items-center rounded-full text-fg-accent-inverse ring-1 ring-fg-accent-inverse/45",
          isCard ? "size-14 [&>svg]:size-7" : "size-12 [&>svg]:size-6",
        )}
      >
        {icon}
      </span>
      <div className={isCard ? undefined : "pt-0.5"}>
        <Heading className="text-heading-sm">{title}</Heading>
        <p className="mt-2 text-body-sm text-fg-inverse-muted">{text}</p>
        {link && linkHint ? <span className="sr-only">{linkHint}</span> : null}
      </div>
      {link ? (
        <ArrowUpRightIcon
          aria-hidden="true"
          weight="bold"
          className="absolute right-5 top-5 size-5 text-fg-accent-inverse/60 transition-[color,translate] duration-(--duration-slow) ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-accent-inverse"
        />
      ) : null}
    </>
  );

  return link ? (
    <a {...link} className={classes}>
      {content}
    </a>
  ) : (
    <div className={classes}>{content}</div>
  );
}
