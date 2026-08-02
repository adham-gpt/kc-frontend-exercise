import type { ComponentType } from "react";
import type { LoaderProps } from "./types";

export interface AddToCartButtonProps {
  /** CTA copy — always from props. */
  label?: string;
  /** Request in flight: the button is disabled and shows the injected Loader. */
  isLoading?: boolean;
  /** Hard-blocked (e.g. every variant sold out). */
  disabled?: boolean;
  /** Injected loading UI; a minimal spinner is used when none is supplied. */
  Loader?: ComponentType<LoaderProps>;
  onClick: () => void;
}

function FallbackSpinner({ className = "" }: LoaderProps) {
  return (
    <svg
      className={`animate-spin ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

/**
 * Primary CTA.
 *
 * Note it stays enabled when the selection is incomplete (decision #1): tapping
 * it surfaces the `selectVariant` warning and highlights the missing groups,
 * which teaches the shopper what to do. A dead disabled button explains nothing.
 */
export default function AddToCartButton({
  label,
  isLoading = false,
  disabled = false,
  Loader,
  onClick,
}: AddToCartButtonProps) {
  const Spinner = Loader ?? FallbackSpinner;
  const isBlocked = disabled || isLoading;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isBlocked}
      aria-busy={isLoading || undefined}
      className={[
        "flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3",
        "text-base font-semibold text-white transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2",
        isBlocked
          ? "cursor-not-allowed bg-gray-400"
          : "bg-gray-900 hover:bg-gray-800 active:bg-black",
      ].join(" ")}
    >
      {/* aria-hidden keeps the accessible name equal to the label prop */}
      {isLoading ? (
        <span aria-hidden className="inline-flex">
          <Spinner className="h-5 w-5" />
        </span>
      ) : null}
      {label}
    </button>
  );
}
