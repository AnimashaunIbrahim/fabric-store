export function formatPrice(kobo) {
  return `₦${(kobo / 100).toLocaleString("en-NG")}`;
}

export function formatYards(yards) {
  const n = Number(yards);
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
