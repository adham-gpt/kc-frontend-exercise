# BuyBox AI Prompting Challenge

## Overview

You have 25 minutes. Use any AI assistant you normally work with (Claude, Copilot, Cursor, ChatGPT — your call). Your task is to prompt an AI to build a reusable BuyBox widget for our platform.

**We are not evaluating the code the AI produces.** We are evaluating how you use AI as a collaborator

**How it works:**

1. Share your screen so we can follow along in real time.
2. Talk through what you're doing as you go — think out loud.
3. At the end we'll spend ~5 minutes discussing the prompts and the output.
4. You may ask us clarifying questions at any point — this is encouraged.

---

## Platform Context

KeepConverting is an A/B experimentation platform for e-commerce brands. We serve experiment variant pages that sit transparently on top of brand stores. All experiment pages are built from prop-driven widget components — the page content comes entirely from JSON, nothing is hardcoded inside a widget.

### Tech stack

- Next.js 14 (Pages Router), TypeScript, Tailwind CSS
- React Query for server/async state, Zustand for UI state
- RTL-first: every widget must work in English (LTR) and Arabic (RTL)
- Mobile-first responsive design

### What already exists (you can reference these)

**`useCart` hook signature:**

```ts
// hooks/useCart.ts
interface AddToCartParams {
  variantId: string;
  quantity: number;
  productId: string;
}

interface CartHook {
  addToCart: (params: AddToCartParams) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useCart(): CartHook { ... }
```

**Product data shape (comes in as props from the page):**

```ts
interface ProductVariant {
  id: string;
  label: string;          // e.g. 'M', 'Red', '500ml'
  available: boolean;
  price: number;
  compareAtPrice?: number; // original price if on sale
}

interface ProductOption {
  name: string;            // e.g. 'Size', 'Color'
  values: ProductVariant[];
}
```

---

## The Widget Brief

Build a reusable BuyBox widget. Here is what product, design, and engineering have agreed on so far:

### Required elements

- Product title and subtitle
- Price display — current price, and the original price if discounted
- One or more variant option groups (e.g. Size, Color) rendered as selectable pills
- Quantity selector
- Add-to-cart CTA button that uses the `useCart` hook
- Stock status indicator

### Hard requirements

- TypeScript throughout — prop interfaces must be explicit and exported
- All text content comes from props — zero hardcoded strings (button label, error messages, currency symbol — all props)
- Must work in both LTR (English) and RTL (Arabic) without layout breaking
- Tailwind CSS for styling
- Mobile-first, responsive
- Graceful handling when props are missing or undefined

### Intentionally left open — your decisions to make

The following are deliberately unspecified. You decide how to handle them, or ask us:

- What should happen when a user hasn't selected a variant yet and taps the CTA?
- How should unavailable variant pills be shown?
- Should the component manage its own loading skeleton, or receive a loading prop?
- How should a discount be visually presented? Is there a discount badge, strikethrough price, or percentage saved?
- What if there are no variants at all (a simple product with a single option)?
