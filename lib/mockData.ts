import { ProductOption } from "@/types/product";

// ─── Mock product ─────────────────────────────────────────────────────────────
// This is the data the preview page passes as props to your BuyBox component.
// All prices are in cents (4900 = $49.00).

export interface MockProduct {
  productId: string;
  title: string;
  subtitle: string;
  options: ProductOption[];
  currency: string;
  labels: {
    addToCart: string;
    outOfStock: string;
    inStock: string;
    soldOut: string;       // shown on unavailable variant pills
    selectVariant: string; // shown when CTA is tapped before selecting all options
    quantity: string;
  };
}

export const MOCK_PRODUCT: MockProduct = {
  productId: "prod-001",
  title: "Classic Cotton Tee",
  subtitle: "Essential everyday wear — 100% organic cotton",
  options: [
    {
      name: "Size",
      values: [
        { id: "size-xs", label: "XS", available: true,  price: 4900, compareAtPrice: 7900 },
        { id: "size-s",  label: "S",  available: true,  price: 4900, compareAtPrice: 7900 },
        { id: "size-m",  label: "M",  available: true,  price: 4900, compareAtPrice: 7900 },
        { id: "size-l",  label: "L",  available: false, price: 4900, compareAtPrice: 7900 },
        { id: "size-xl", label: "XL", available: true,  price: 4900, compareAtPrice: 7900 },
      ],
    },
    {
      name: "Color",
      values: [
        { id: "color-black", label: "Black", available: true,  price: 4900, compareAtPrice: 7900 },
        { id: "color-white", label: "White", available: true,  price: 4900, compareAtPrice: 7900 },
        { id: "color-olive", label: "Olive", available: false, price: 4900, compareAtPrice: 7900 },
      ],
    },
  ],
  currency: "$",
  labels: {
    addToCart: "Add to Cart",
    outOfStock: "Out of Stock",
    inStock: "In Stock",
    soldOut: "Sold Out",
    selectVariant: "Please select all options before adding to cart",
    quantity: "Quantity",
  },
};

// ─── Arabic variant ───────────────────────────────────────────────────────────
// Same product, Arabic labels — used when direction is switched to RTL.

export const MOCK_PRODUCT_AR: MockProduct = {
  ...MOCK_PRODUCT,
  title: "تيشيرت قطن كلاسيكي",
  subtitle: "ملابس يومية أساسية — قطن عضوي 100%",
  currency: "ر.س",
  labels: {
    addToCart: "أضف إلى السلة",
    outOfStock: "غير متوفر",
    inStock: "متوفر",
    soldOut: "نفد المخزون",
    selectVariant: "يرجى اختيار جميع الخيارات قبل الإضافة",
    quantity: "الكمية",
  },
};
