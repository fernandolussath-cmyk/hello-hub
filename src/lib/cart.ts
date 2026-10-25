export type CartLine = {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  size?: string | undefined;
};

const CART_STORAGE_KEY = "suleiman-cart";

export function loadCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartLine[]) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Keep the ordering flow usable even if storage is unavailable.
  }
}

export const money = (value: number) => new Intl.NumberFormat("pt-AO").format(value) + " Kz";
export const parsePrice = (price: string) => Number(price.replace(/[^0-9]/g, ""));
