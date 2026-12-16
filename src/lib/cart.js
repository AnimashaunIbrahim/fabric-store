export const CART_KEY = "mpf_cart_v1";

export function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function cartCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.unitPriceKobo * item.quantity, 0);
}

export function cartKey(variantId, bundleId) {
  return `${variantId}::${bundleId || "yard"}`;
}
