import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

/** Page-width frame with fluid gutters (`max-w-page` + `px-gutter`). */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cx("mx-auto w-full max-w-page px-gutter", className)} {...props} />;
}
