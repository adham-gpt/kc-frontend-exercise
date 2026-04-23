/**
 * BuyBox — test suite
 *
 * These tests define the expected behaviour of your BuyBox widget.
 * Run them with:  npm test
 * Watch mode:     npm run test:watch
 *
 * All tests will FAIL until you implement the component — that's intentional.
 * Work through them one by one; green tests = requirements met.
 *
 * The mock data used here lives in lib/mockData.ts.
 * The useCart hook is mocked — check the bottom of this file for the mock shape.
 */

import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useCart } from "@/hooks/useCart";
import BuyBox from "./index";
import { MOCK_PRODUCT } from "@/lib/mockData";

// ─── Mock useCart ─────────────────────────────────────────────────────────────
// useCart is mocked so tests don't depend on its internal implementation.
// You can inspect calls to mockAddToCart to verify your component calls it correctly.

jest.mock("@/hooks/useCart");

const mockAddToCart = jest.fn().mockResolvedValue(undefined);

beforeEach(() => {
  mockAddToCart.mockClear();
  (useCart as jest.Mock).mockReturnValue({
    addToCart: mockAddToCart,
    isLoading: false,
    error: null,
  });
});

// ─── Helper ───────────────────────────────────────────────────────────────────
// Renders BuyBox with the full mock product. Pass overrides to test edge cases.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderBuyBox(overrides: Record<string, any> = {}) {
  // Props are cast to any while BuyBoxProps is being defined — remove the cast
  // once your interface is in place.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render(<BuyBox {...(MOCK_PRODUCT as any)} dir="ltr" {...overrides} />);
}

// ─────────────────────────────────────────────────────────────────────────────
//  1. RENDERING
//  Basic smoke tests — does the component mount and show the right content?
// ─────────────────────────────────────────────────────────────────────────────

describe("1. Rendering", () => {
  test("renders without crashing", () => {
    renderBuyBox();
  });

  test("renders in RTL (dir='rtl') without crashing", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<BuyBox {...(MOCK_PRODUCT as any)} dir="rtl" />);
  });

  test("displays the product title", () => {
    renderBuyBox();
    expect(screen.getByText(MOCK_PRODUCT.title)).toBeInTheDocument();
  });

  test("displays the product subtitle", () => {
    renderBuyBox();
    expect(screen.getByText(MOCK_PRODUCT.subtitle)).toBeInTheDocument();
  });

  test("renders a CTA button", () => {
    renderBuyBox();
    // The button must be findable by its label — which comes from props
    expect(
      screen.getByRole("button", { name: MOCK_PRODUCT.labels.addToCart })
    ).toBeInTheDocument();
  });

  test("renders all variant option group names", () => {
    renderBuyBox();
    // Each ProductOption.name ('Size', 'Color') should appear in the UI
    for (const option of MOCK_PRODUCT.options) {
      expect(screen.getByText(option.name)).toBeInTheDocument();
    }
  });

  test("renders all variant pill labels", () => {
    renderBuyBox();
    // Every variant label (XS, S, M, L, XL, Black, White, Olive) must be visible
    for (const option of MOCK_PRODUCT.options) {
      for (const variant of option.values) {
        expect(screen.getByText(variant.label)).toBeInTheDocument();
      }
    }
  });
});

// ─────────────────────────────────────────────────────────────────────────────
//  2. PROP-DRIVEN CONTENT
//  Verifies that ALL user-visible strings come from props, not hardcoded values.
//  This directly tests the hard requirement: "zero hardcoded strings".
// ─────────────────────────────────────────────────────────────────────────────

describe("2. Prop-driven content", () => {
  test("CTA label is driven by props — not hardcoded", () => {
    // Render with a unique label that would never appear by coincidence
    const uniqueLabel = "ADD_TO_CART_TEST_UNIQUE_9f3a";
    renderBuyBox({ labels: { ...MOCK_PRODUCT.labels, addToCart: uniqueLabel } });

    expect(screen.getByText(uniqueLabel)).toBeInTheDocument();
    // The hardcoded default must NOT appear
    expect(screen.queryByText("Add to Cart")).not.toBeInTheDocument();
  });

  test("currency symbol is driven by props", () => {
    // Render with a unique currency string
    renderBuyBox({ currency: "TEST_CURRENCY_XYZ" });
    expect(screen.getByText(/TEST_CURRENCY_XYZ/)).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
//  3. UNAVAILABLE VARIANTS
//  Verifies that sold-out variant pills are non-interactive.
//  In mock data: 'L' (Size) and 'Olive' (Color) are available: false.
// ─────────────────────────────────────────────────────────────────────────────

describe("3. Unavailable variants", () => {
  test("unavailable variant pills are marked as disabled", () => {
    renderBuyBox();

    // These labels map to variants with available: false in MOCK_PRODUCT
    const unavailableLabels = ["L", "Olive"];

    for (const label of unavailableLabels) {
      const pillText = screen.getByText(label);
      // Walk up to the nearest interactive element
      const pill =
        pillText.closest("button, [role='button'], [role='radio']") ?? pillText;
      // Must be marked disabled — either via HTML attribute or ARIA
      expect(pill).toBeDisabled();
    }
  });

  test("clicking an unavailable variant does not register a selection", async () => {
    const user = userEvent.setup();
    renderBuyBox();

    // Click 'L' (unavailable) then immediately try to add to cart.
    // addToCart should not fire because 'L' is not a valid selection.
    await user.click(screen.getByText("L"));
    await user.click(
      screen.getByRole("button", { name: MOCK_PRODUCT.labels.addToCart })
    );

    expect(mockAddToCart).not.toHaveBeenCalled();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
//  4. ADD TO CART BEHAVIOUR
//  Verifies the core interaction flow.
// ─────────────────────────────────────────────────────────────────────────────

describe("4. Add to cart", () => {
  test("does NOT call addToCart when no variants are selected", async () => {
    const user = userEvent.setup();
    renderBuyBox();

    await user.click(
      screen.getByRole("button", { name: MOCK_PRODUCT.labels.addToCart })
    );

    expect(mockAddToCart).not.toHaveBeenCalled();
  });

  test("calls addToCart after all option groups are selected", async () => {
    const user = userEvent.setup();
    renderBuyBox();

    // Select one available variant from each option group
    await user.click(screen.getByText("S"));      // Size – available
    await user.click(screen.getByText("Black"));   // Color – available

    await user.click(
      screen.getByRole("button", { name: MOCK_PRODUCT.labels.addToCart })
    );

    expect(mockAddToCart).toHaveBeenCalledTimes(1);
  });

  test("passes the correct productId to addToCart", async () => {
    const user = userEvent.setup();
    renderBuyBox();

    await user.click(screen.getByText("S"));
    await user.click(screen.getByText("Black"));
    await user.click(
      screen.getByRole("button", { name: MOCK_PRODUCT.labels.addToCart })
    );

    expect(mockAddToCart).toHaveBeenCalledWith(
      expect.objectContaining({ productId: MOCK_PRODUCT.productId })
    );
  });

  test("passes a quantity of at least 1 to addToCart", async () => {
    const user = userEvent.setup();
    renderBuyBox();

    await user.click(screen.getByText("S"));
    await user.click(screen.getByText("Black"));
    await user.click(
      screen.getByRole("button", { name: MOCK_PRODUCT.labels.addToCart })
    );

    expect(mockAddToCart).toHaveBeenCalledWith(
      expect.objectContaining({ quantity: expect.any(Number) })
    );
    const { quantity } = mockAddToCart.mock.calls[0][0];
    expect(quantity).toBeGreaterThanOrEqual(1);
  });

  test("CTA button is disabled while the cart request is in flight", () => {
    (useCart as jest.Mock).mockReturnValue({
      addToCart: mockAddToCart,
      isLoading: true,
      error: null,
    });
    renderBuyBox();

    const cta = screen.getByRole("button", {
      name: MOCK_PRODUCT.labels.addToCart,
    });
    expect(cta).toBeDisabled();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
//  5. RTL SUPPORT
//  Verifies that the component signals its direction to the DOM correctly.
//  This is required for CSS logical properties and dir-aware styling to work.
// ─────────────────────────────────────────────────────────────────────────────

describe("5. RTL support", () => {
  test("root element (or a container) has dir='rtl' when prop is 'rtl'", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { container } = render(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <BuyBox {...(MOCK_PRODUCT as any)} dir="rtl" />
    );
    // The dir attribute must appear somewhere in the component's DOM tree
    expect(container.querySelector("[dir='rtl']")).toBeInTheDocument();
  });

  test("root element (or a container) has dir='ltr' when prop is 'ltr'", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { container } = render(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <BuyBox {...(MOCK_PRODUCT as any)} dir="ltr" />
    );
    expect(container.querySelector("[dir='ltr']")).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
//  6. GRACEFUL DEGRADATION
//  Optional props must not crash the component when absent.
// ─────────────────────────────────────────────────────────────────────────────

describe("6. Graceful degradation", () => {
  test("renders without a subtitle", () => {
    renderBuyBox({ subtitle: undefined });
  });

  test("renders when options array is empty (simple product, no variants)", () => {
    renderBuyBox({ options: [] });
  });

  test("renders when compareAtPrice is absent (no discount)", () => {
    renderBuyBox({
      options: MOCK_PRODUCT.options.map((opt) => ({
        ...opt,
        values: opt.values.map(({ compareAtPrice: _, ...v }) => v),
      })),
    });
  });
});
