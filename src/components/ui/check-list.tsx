import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { cx } from "@/lib/cx";

type CheckListProps = {
  items: string[];
  className?: string;
};

/** Short list of commitments with gold check marks, for dark (inverse) surfaces. */
export function CheckList({ items, className }: CheckListProps) {
  return (
    <ul className={cx("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body text-fg-inverse">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-fg-accent-inverse/15 text-fg-accent-inverse">
            <CheckIcon aria-hidden="true" weight="bold" className="size-3.5" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
