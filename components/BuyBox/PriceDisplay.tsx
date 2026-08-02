import { discountPercent, formatAmount } from "./utils";

export interface PriceDisplayProps {
  /** Current price in cents. */
  price?: number;
  /** Original price in cents, when the item is discounted. */
  compareAtPrice?: number;
  /** Currency symbol from props — never hardcoded. */
  currency?: string;
  /** Optional prefix for the discount badge, e.g. "Save". */
  saveLabel?: string;
}

/**
 * Price block.
 *
 * Discount presentation (decision #4): the original price is struck through in
 * a muted/negative tone, the payable price is bolder in a positive tone, and a
 * percentage-saved badge sits alongside.
 *
 * The currency symbol is printed once, on the payable price: the struck-through
 * original sits immediately beside it and inherits the same currency context.
 * Repeating the symbol on both lines adds noise and makes the currency
 * ambiguous to assistive tech reading the two prices as one phrase.
 */
export default function PriceDisplay({
  price,
  compareAtPrice,
  currency,
  saveLabel,
}: PriceDisplayProps) {
  const current = formatAmount(price);
  const original = formatAmount(compareAtPrice);
  const percent = discountPercent(price, compareAtPrice);
  const isDiscounted = percent !== null && original !== null;

  if (!current) return null;

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span
        className={`text-2xl font-bold tracking-tight ${
          isDiscounted ? "text-emerald-700" : "text-gray-900"
        }`}
      >
        {currency ?? ""}
        <bdi>{current}</bdi>
      </span>

      {isDiscounted ? (
        <>
          <s className="text-base font-medium text-rose-400 decoration-rose-400/70">
            <bdi>{original}</bdi>
          </s>
          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            {saveLabel ? `${saveLabel} ` : "−"}
            <bdi>{percent}%</bdi>
          </span>
        </>
      ) : null}
    </div>
  );
}
