import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { cartCount, cartKey, cartTotal, loadCart, saveCart } from "../lib/cart.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadCart());
  const [notice, setNotice] = useState("");

  useEffect(() => {
    saveCart(items);
  }, [items]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 2200);
    return () => clearTimeout(t);
  }, [notice]);

  function addItem(item, quantity = 1) {
    const key = cartKey(item.variantId, item.bundleId);
    const max = item.maxQuantity;
    let added = false;
    setItems((prev) => {
      const existing = prev.find((i) => cartKey(i.variantId, i.bundleId) === key);
      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, max);
        added = nextQty !== existing.quantity;
        return prev.map((i) =>
          cartKey(i.variantId, i.bundleId) === key ? { ...i, quantity: nextQty } : i
        );
      }
      if (max < 1) return prev;
      added = true;
      return [...prev, { ...item, quantity: Math.min(quantity, max) }];
    });
    setNotice(added ? "Added to cart." : "No more stock available for this item.");
  }

  function updateQuantity(variantId, bundleId, quantity) {
    const key = cartKey(variantId, bundleId);
    setItems((prev) =>
      prev
        .map((i) => {
          if (cartKey(i.variantId, i.bundleId) !== key) return i;
          const next = Math.max(1, Math.min(quantity, i.maxQuantity));
          return { ...i, quantity: next };
        })
        .filter((i) => i.quantity > 0)
    );
  }

  function removeItem(variantId, bundleId) {
    const key = cartKey(variantId, bundleId);
    setItems((prev) => prev.filter((i) => cartKey(i.variantId, i.bundleId) !== key));
  }

  function clearCart() {
    setItems([]);
  }

  const value = useMemo(
    () => ({
      items,
      notice,
      count: cartCount(items),
      totalKobo: cartTotal(items),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, notice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
