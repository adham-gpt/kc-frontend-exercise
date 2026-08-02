import type { StockState } from "./types";

export interface StockStatusProps {
  state: StockState;
  /** Copy for the current state — undefined hides the badge entirely. */
  label?: string;
  className?: string;
}

const TONE: Record<StockState, string> = {
  inStock: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  outOfStock: "bg-amber-50 text-amber-700 ring-amber-600/20",
  soldOut: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const DOT: Record<StockState, string> = {
  inStock: "bg-emerald-500",
  outOfStock: "bg-amber-500",
  soldOut: "bg-rose-500",
};

/** Stock indicator pill. Also used as the badge overlaid on the media block. */
export default function StockStatus({
  state,
  label,
  className = "",
}: StockStatusProps) {
  if (!label) return null;

  return (
    <span
      data-testid="stock-status"
      data-state={state}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${TONE[state]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[state]}`} aria-hidden />
      {label}
    </span>
  );
}
