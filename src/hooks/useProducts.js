import { useMemo, useState } from "react";
import { listProducts } from "../services/productService.js";

export function useProducts(initial = {}) {
  const [category, setCategory] = useState(initial.category || "all");
  const [query, setQuery] = useState(initial.query || "");
  const [maxPriceKobo, setMaxPriceKobo] = useState(initial.maxPriceKobo || null);
  const [sort, setSort] = useState(initial.sort || "featured");

  const products = useMemo(
    () => listProducts({ category, query, maxPriceKobo, sort }),
    [category, query, maxPriceKobo, sort]
  );

  return {
    products,
    filters: { category, query, maxPriceKobo, sort },
    setCategory,
    setQuery,
    setMaxPriceKobo,
    setSort,
  };
}
