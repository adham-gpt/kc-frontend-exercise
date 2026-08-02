import type { ProductVariant } from "@/types/product";

export interface VariantPillProps {
  variant: ProductVariant;
  selected: boolean;
  /** Copy shown under the label on unavailable pills. */
  soldOutLabel?: string;
  onSelect: (variant: ProductVariant) => void;
}

/**
 * A single selectable variant.
 *
 * Unavailable variants (decision #2) stay visible but are natively `disabled`,
 * dimmed, struck through and annotated with the `soldOut` label — so shoppers
 * can still see the option exists, which is a stronger signal than hiding it.
 */
export default function VariantPill({
  variant,
  selected,
  soldOutLabel,
  onSelect,
}: VariantPillProps) {
  const disabled = !variant.available;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onClick={() => !disabled && onSelect(variant)}
      className={[
        "min-h-[44px] rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2",
        disabled
          ? "cursor-not-allowed border-gray-200 bg-gray-50 text-gray-300 line-through"
          : selected
            ? "border-gray-900 bg-gray-900 text-white"
            : "border-gray-300 bg-white text-gray-800 hover:border-gray-500",
      ].join(" ")}
    >
      <span className="block leading-none">{variant.label}</span>
      {disabled && soldOutLabel ? (
        <span className="mt-1 block text-[10px] font-normal leading-none text-gray-400 no-underline">
          {soldOutLabel}
        </span>
      ) : null}
    </button>
  );
}
