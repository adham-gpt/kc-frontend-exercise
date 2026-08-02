// =============================================================================
//  BuyBox Widget
//  Prop-driven, RTL-safe, mobile-first. No copy is hardcoded — every visible
//  string arrives via `labels` / `currency` and a missing label hides its
//  element rather than falling back to English.
// =============================================================================

import { useMemo, useState } from "react";
import { useCart } from "@/hooks/useCart";
import AddToCartButton from "./AddToCartButton";
import PriceDisplay from "./PriceDisplay";
import ProductHeader from "./ProductHeader";
import ProductMedia from "./ProductMedia";
import QuantitySelector from "./QuantitySelector";
import VariantOptionGroup from "./VariantOptionGroup";
import {
  firstAvailableVariant,
  normalizeOptions,
  optionKey,
} from "./utils";
import type { BuyBoxProps, StockState } from "./types";
import type { ProductVariant } from "@/types/product";

export type {
  BuyBoxProps,
  BuyBoxLabels,
  Direction,
  LoaderProps,
  StockState,
} from "./types";
export { default as PriceDisplay } from "./PriceDisplay";
export { default as ProductHeader } from "./ProductHeader";
export { default as ProductMedia } from "./ProductMedia";
export { default as QuantitySelector } from "./QuantitySelector";
export { default as StockStatus } from "./StockStatus";
export { default as VariantOptionGroup } from "./VariantOptionGroup";
export { default as VariantPill } from "./VariantPill";
export { default as AddToCartButton } from "./AddToCartButton";

export default function BuyBox({
  productId,
  title,
  subtitle,
  options,
  currency,
  labels,
  dir = "ltr",
  price,
  compareAtPrice,
  minQuantity = 1,
  maxQuantity = 99,
  Loader,
  isLoading = false,
  className = "",
  onAddToCartSuccess,
}: BuyBoxProps) {
  const { addToCart, isLoading: isAddingToCart, error } = useCart();

  const groups = useMemo(() => normalizeOptions(options), [options]);

  /** variant selected per option group, keyed by index+name. */
  const [selection, setSelection] = useState<Record<string, ProductVariant>>({});
  const [quantity, setQuantity] = useState(Math.max(1, minQuantity));
  const [showSelectionWarning, setShowSelectionWarning] = useState(false);

  const selectableGroups = groups.filter((group) => group.values.length > 0);
  const missingGroups = selectableGroups.filter(
    (group, index) => !selection[optionKey(group, index)]
  );
  const hasCompleteSelection = missingGroups.length === 0;

  // ─── Stock state ────────────────────────────────────────────────────────────
  // Fully sold out = no group has a single available variant.
  // Out of stock  = at least one group is entirely unavailable, so no valid
  //                 combination can be assembled.
  const stockState: StockState = useMemo(() => {
    if (!selectableGroups.length) return "inStock";
    const availabilityPerGroup = selectableGroups.map((group) =>
      group.values.some((variant) => variant.available)
    );
    if (availabilityPerGroup.every((hasStock) => !hasStock)) return "soldOut";
    if (availabilityPerGroup.some((hasStock) => !hasStock)) return "outOfStock";
    return "inStock";
  }, [selectableGroups]);

  const statusLabel = labels?.[stockState];
  const isPurchasable = stockState !== "soldOut" && stockState !== "outOfStock";

  // ─── Pricing ────────────────────────────────────────────────────────────────
  // Pricing follows the first option group: its selected variant when the
  // shopper has chosen one, otherwise its first available variant so a price is
  // always visible. Simple products fall back to the top-level price props.
  const priceSource: ProductVariant | undefined = selectableGroups.length
    ? selection[optionKey(selectableGroups[0], 0)] ??
      firstAvailableVariant(selectableGroups[0])
    : undefined;

  const currentPrice = priceSource ? priceSource.price : price;
  const currentCompareAt = priceSource ? priceSource.compareAtPrice : compareAtPrice;

  // ─── Handlers ───────────────────────────────────────────────────────────────
  const handleSelect = (key: string) => (variant: ProductVariant) => {
    if (!variant.available) return;
    setSelection((previous) => ({ ...previous, [key]: variant }));
    setShowSelectionWarning(false);
  };

  const handleAddToCart = async () => {
    // Decision #1: an incomplete selection surfaces the `selectVariant` warning
    // and marks the missing groups instead of firing a doomed request.
    if (!hasCompleteSelection) {
      setShowSelectionWarning(true);
      return;
    }

    // A simple product with no option groups has no variant id of its own, so
    // the product id is sent through as the variant id.
    const variantId = selectableGroups.length
      ? selection[optionKey(selectableGroups[0], 0)].id
      : productId;

    const params = { variantId, quantity, productId };

    try {
      await addToCart(params);
      onAddToCartSuccess?.(params);
    } catch {
      // useCart owns the error state; it is rendered below.
    }
  };

  const errorMessage = error ? labels?.cartError ?? error : null;

  // ─── Injected loading UI (decision #3) ──────────────────────────────────────
  if (isLoading) {
    return (
      <div
        dir={dir}
        data-testid="buybox-loading"
        className={`rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 ${className}`}
      >
        {Loader ? <Loader className="w-full" /> : null}
      </div>
    );
  }

  return (
    <div
      dir={dir}
      data-testid="buybox"
      className={`space-y-5 rounded-2xl border border-gray-200 bg-white p-4 text-start shadow-sm sm:p-6 ${className}`}
    >
      <ProductMedia state={stockState} statusLabel={statusLabel} />

      <ProductHeader title={title} subtitle={subtitle} />

      <PriceDisplay
        price={currentPrice}
        compareAtPrice={currentCompareAt}
        currency={currency}
        saveLabel={labels?.save}
      />

      {selectableGroups.length > 0 ? (
        <div className="space-y-4">
          {selectableGroups.map((group, index) => {
            const key = optionKey(group, index);
            return (
              <VariantOptionGroup
                key={key}
                option={group}
                selectedId={selection[key]?.id}
                soldOutLabel={labels?.soldOut}
                invalid={showSelectionWarning && !selection[key]}
                onSelect={handleSelect(key)}
              />
            );
          })}
        </div>
      ) : null}

      <QuantitySelector
        value={quantity}
        min={Math.max(1, minQuantity)}
        max={Math.max(Math.max(1, minQuantity), maxQuantity)}
        label={labels?.quantity}
        decreaseLabel={labels?.decreaseQuantity}
        increaseLabel={labels?.increaseQuantity}
        disabled={isAddingToCart}
        onChange={setQuantity}
      />

      {showSelectionWarning && labels?.selectVariant ? (
        <p
          role="alert"
          className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-inset ring-amber-600/20"
        >
          {labels.selectVariant}
        </p>
      ) : null}

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-inset ring-rose-600/20"
        >
          {errorMessage}
        </p>
      ) : null}

      <AddToCartButton
        label={labels?.addToCart}
        isLoading={isAddingToCart}
        disabled={!isPurchasable}
        Loader={Loader}
        onClick={handleAddToCart}
      />
    </div>
  );
}
