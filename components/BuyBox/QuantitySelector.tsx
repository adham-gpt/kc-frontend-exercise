export interface QuantitySelectorProps {
  value: number;
  min: number;
  max: number;
  label?: string;
  decreaseLabel?: string;
  increaseLabel?: string;
  disabled?: boolean;
  onChange: (next: number) => void;
}

/**
 * Quantity stepper. The +/− glyphs are direction-agnostic symbols, so the
 * control needs no copy of its own; accessible names still come from props
 * when the page supplies them.
 */
export default function QuantitySelector({
  value,
  min,
  max,
  label,
  decreaseLabel,
  increaseLabel,
  disabled = false,
  onChange,
}: QuantitySelectorProps) {
  const stepClasses =
    "flex h-11 w-11 items-center justify-center text-lg text-gray-700 transition-colors disabled:cursor-not-allowed disabled:text-gray-300 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900";

  return (
    <div className="space-y-2">
      {label ? (
        <div className="text-sm font-medium text-gray-900" id="buybox-qty-label">
          {label}
        </div>
      ) : null}

      <div
        className="inline-flex items-stretch overflow-hidden rounded-lg border border-gray-300"
        role="group"
        aria-labelledby={label ? "buybox-qty-label" : undefined}
      >
        <button
          type="button"
          className={stepClasses}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={disabled || value <= min}
          aria-label={decreaseLabel}
        >
          −
        </button>

        <output
          className="flex min-w-[3rem] items-center justify-center border-x border-gray-300 text-sm font-semibold text-gray-900"
          aria-live="polite"
        >
          <bdi>{value}</bdi>
        </output>

        <button
          type="button"
          className={stepClasses}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={disabled || value >= max}
          aria-label={increaseLabel}
        >
          +
        </button>
      </div>
    </div>
  );
}
