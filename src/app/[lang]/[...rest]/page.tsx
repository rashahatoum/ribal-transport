import { notFound } from "next/navigation";

/**
 * Every path below a locale that no other route handles. Calling `notFound()`
 * here renders `[lang]/not-found.tsx` inside the site layout, in the visitor's
 * language, instead of the framework's bare 404 page.
 */
export default function UnknownPage() {
  notFound();
}
