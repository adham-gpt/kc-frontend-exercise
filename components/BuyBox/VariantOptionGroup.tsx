import VariantPill from "./VariantPill";
import type { ProductOption, ProductVariant } from "@/types/product";

export interface VariantOptionGroupProps {
  option: ProductOption;
  /** Id of the currently selected variant in this group. */
  selectedId?: string;
  soldOutLabel?: string;
  /** Highlights the group when the shopper skipped it and tapped the CTA. */
  invalid?: boolean;
  onSelect: (variant: ProductVariant) => void;
}

/** One option group (Size, Color, …) rendered as a radio group of pills. */
export default function VariantOptionGroup({
  option,
  selectedId,
  soldOutLabel,
  invalid = false,
  onSelect,
}: VariantOptionGroupProps) {
  if (!option.values.length) return null;

  return (
    <div className="space-y-2">
      <div
        className={`text-sm font-medium ${
          invalid ? "text-amber-700" : "text-gray-900"
        }`}
      >
        {option.name}
      </div>
      <div
        role="radiogroup"
        aria-label={option.name}
        aria-invalid={invalid || undefined}
        className="flex flex-wrap gap-2"
      >
        {option.values.map((variant) => (
          <VariantPill
            key={variant.id}
            variant={variant}
            selected={variant.id === selectedId}
            soldOutLabel={soldOutLabel}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
