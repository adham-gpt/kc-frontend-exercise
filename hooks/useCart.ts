import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AddToCartParams {
  variantId: string;
  quantity: number;
  productId: string;
}

export interface CartHook {
  addToCart: (params: AddToCartParams) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
// Stub implementation for the exercise.
// Simulates a 1.2s async add-to-cart call and logs to the console.
// To simulate an error: set SIMULATE_ERROR to true.

const SIMULATE_ERROR = false;

export function useCart(): CartHook {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addToCart = async (params: AddToCartParams): Promise<void> => {
    setIsLoading(true);
    setError(null);

    console.log("[useCart] addToCart called →", params);

    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 1200));

    if (SIMULATE_ERROR) {
      const message = "Failed to add item to cart. Please try again.";
      setError(message);
      setIsLoading(false);
      throw new Error(message);
    }

    console.log("[useCart] ✓ Item added successfully");
    setIsLoading(false);
  };

  return { addToCart, isLoading, error };
}
