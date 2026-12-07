import Image from "next/image";

const sources = {
  /** Green + gold, transparent: for light backgrounds. */
  light: "/images/brand/ribal-logo.webp",
  /** Cream + gold, transparent: for dark backgrounds. */
  dark: "/images/brand/ribal-logo-dark-transparent.webp",
} as const;

type LogoProps = {
  /** Background the logo sits on. */
  tone: keyof typeof sources;
  /** Height-driven sizing via classes, e.g. `h-9 w-auto`. */
  className?: string;
  /** Rendered width hint for responsive image selection. */
  sizes: string;
  /** Accessible name; pass "" when a wrapping link already provides one. */
  alt?: string;
  /** Above-the-fold usage: load eagerly. */
  eager?: boolean;
};

/** The approved Ribal Transport logo. Artwork is never altered, only scaled. */
export function Logo({ tone, className, sizes, alt = "Ribal Transport", eager = false }: LogoProps) {
  return (
    <Image
      src={sources[tone]}
      alt={alt}
      width={721}
      height={211}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
