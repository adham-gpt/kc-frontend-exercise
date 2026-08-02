import type { ProductOption, ProductVariant } from "@/types/product";

/**
 * Formats a price given in cents. Returns null for missing/invalid input so
 * callers can skip rendering entirely instead of printing "NaN".
 * The currency symbol is rendered separately by <Money /> so it appears
 * exactly once per price block.
 */
export function formatAmount(cents?: number): string | null {
  if (typeof cents !== "number" || !Number.isFinite(cents)) return null;
  return (cents / 100).toFixed(2);
}

/** Percentage saved, rounded. Null when there is no real discount. */
export function discountPercent(
  price?: number,
  compareAtPrice?: number
): number | null {
  if (
    typeof price !== "number" ||
    typeof compareAtPrice !== "number" ||
    !Number.isFinite(price) ||
    !Number.isFinite(compareAtPrice) ||
    compareAtPrice <= price
  ) {
    return null;
  }
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/** Defensive: pages may send undefined, null or malformed option groups. */
export function normalizeOptions(options?: ProductOption[]): ProductOption[] {
  if (!Array.isArray(options)) return [];
  return options
    .filter((option): option is ProductOption => Boolean(option?.name))
    .map((option) => ({
      ...option,
      values: Array.isArray(option.values)
        ? option.values.filter((v): v is ProductVariant => Boolean(v?.id))
        : [],
    }));
}

/** Stable key for a group — option names are not guaranteed to be unique. */
export function optionKey(option: ProductOption, index: number): string {
  return `${index}:${option.name}`;
}

/** First selectable variant of a group, used as the pricing fallback. */
export function firstAvailableVariant(
  option?: ProductOption
): ProductVariant | undefined {
  return option?.values.find((v) => v.available) ?? option?.values[0];
}
