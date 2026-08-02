// =============================================================================
//  BuyBox — public prop contract
//  Every user-visible string in the widget comes from here. Nothing is hardcoded.
// =============================================================================

import type { ComponentType } from "react";
import type { ProductOption, ProductVariant } from "@/types/product";

export type { ProductOption, ProductVariant };

/** Reading direction of the host page. */
export type Direction = "ltr" | "rtl";

/** Stock state derived from the product data + the current selection. */
export type StockState = "inStock" | "outOfStock" | "soldOut";

/**
 * All copy rendered by the widget.
 * Every field is optional: a missing label hides its element rather than
 * falling back to a hardcoded English string.
 */
export interface BuyBoxLabels {
  /** CTA button text. */
  addToCart?: string;
  /** Badge text when the current selection is unavailable. */
  outOfStock?: string;
  /** Badge text when the product can be purchased. */
  inStock?: string;
  /** Badge text when every variant is unavailable + text on sold-out pills. */
  soldOut?: string;
  /** Warning shown when the CTA is tapped before every option is selected. */
  selectVariant?: string;
  /** Label above the quantity stepper. */
  quantity?: string;
  /** Accessible name for the decrement button. */
  decreaseQuantity?: string;
  /** Accessible name for the increment button. */
  increaseQuantity?: string;
  /** Overrides the error message returned by useCart. */
  cartError?: string;
  /** Prefix for the discount badge, e.g. "Save" → "Save 38%". */
  save?: string;
}

/** Contract for the injected loading UI. */
export interface LoaderProps {
  className?: string;
}

export interface BuyBoxProps {
  /** Product identifier passed straight through to useCart. */
  productId: string;
  /** Main product name. */
  title?: string;
  /** Secondary line under the title. */
  subtitle?: string;
  /** Variant option groups (Size, Color, …). Empty/undefined = simple product. */
  options?: ProductOption[];
  /** Currency symbol or code — never hardcoded, always from the page JSON. */
  currency?: string;
  /** All copy. */
  labels?: BuyBoxLabels;
  /** Reading direction. Defaults to "ltr". */
  dir?: Direction;

  /**
   * Price for a simple product with no option groups (in cents).
   * Ignored when `options` contains variants — those carry their own pricing.
   */
  price?: number;
  /** Original price for a simple product, in cents. */
  compareAtPrice?: number;

  /** Quantity bounds for the stepper. */
  minQuantity?: number;
  maxQuantity?: number;

  /**
   * Injected loading UI (decision #3 in the brief): the host page owns the
   * loading visuals so they can match each experiment's design.
   * Used both for the full-widget skeleton and inside the CTA while the
   * add-to-cart request is in flight.
   */
  Loader?: ComponentType<LoaderProps>;
  /** When true the widget renders the injected Loader instead of its content. */
  isLoading?: boolean;

  /** Optional extra classes on the root element. */
  className?: string;
  /** Fired after a successful addToCart call. */
  onAddToCartSuccess?: (params: {
    variantId: string;
    quantity: number;
    productId: string;
  }) => void;
}
