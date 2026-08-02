import StockStatus from "./StockStatus";
import type { StockState } from "./types";

export interface ProductMediaProps {
  state: StockState;
  statusLabel?: string;
}

/**
 * Media block for the product shot.
 * The product data model carries no image URL yet, so this renders a
 * fixed-ratio placeholder — its job is to host the stock status badge, which
 * is anchored with logical `start-*` inset so it flips correctly in RTL.
 */
export default function ProductMedia({ state, statusLabel }: ProductMediaProps) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 sm:aspect-[16/10]">
      <div
        className="flex h-full w-full items-center justify-center text-gray-300"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.25}
          className="h-12 w-12"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 16l-5-5-6 6-2-2-5 5" strokeLinecap="round" />
        </svg>
      </div>

      <StockStatus
        state={state}
        label={statusLabel}
        className="absolute start-3 top-3 bg-white/90 backdrop-blur-sm"
      />
    </div>
  );
}
