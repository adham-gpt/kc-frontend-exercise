// ─── Product types ────────────────────────────────────────────────────────────
// These are the core data shapes used across all KC experiment pages.
// Your BuyBox widget will receive data that matches these interfaces.

export interface ProductVariant {
  id: string;
  label: string;           // e.g. 'M', 'Red', '500ml'
  available: boolean;
  price: number;           // in cents  e.g. 4900 = $49.00
  compareAtPrice?: number; // original price if on sale (in cents)
}

export interface ProductOption {
  name: string;            // e.g. 'Size', 'Color'
  values: ProductVariant[];
}
