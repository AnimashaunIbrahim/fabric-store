import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Filters from "../components/Filters.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useProducts } from "../hooks/useProducts.js";

const PER_PAGE = 24;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const { products, filters, setCategory, setQuery, setMaxPriceKobo, setSort } = useProducts({
    category: initialCategory,
  });
  const [page, setPage] = useState(1);

  // Sync category from URL on first load / when URL changes externally.
  useEffect(() => {
    const cat = searchParams.get("category") || "all";
    setCategory(cat);
  }, [searchParams, setCategory]);

  // Reset to page 1 when filters change.
  useEffect(() => {
    setPage(1);
  }, [filters.category, filters.query, filters.maxPriceKobo, filters.sort]);

  function handleCategory(next) {
    setCategory(next);
    const nextParams = new URLSearchParams(searchParams);
    if (next === "all") nextParams.delete("category");
    else nextParams.set("category", next);
    setSearchParams(nextParams, { replace: true });
  }

  const totalPages = Math.max(1, Math.ceil(products.length / PER_PAGE));
  const pageItems = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return products.slice(start, start + PER_PAGE);
  }, [products, page]);

  return (
    <div className="section shop-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Shop</span>
        </nav>

        <Filters
          filters={filters}
          setCategory={handleCategory}
          setQuery={setQuery}
          setMaxPriceKobo={setMaxPriceKobo}
          setSort={setSort}
          resultCount={products.length}
        />

        {pageItems.length > 0 ? (
          <>
            <div className="product-grid">
              {pageItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="pagination" aria-label="Pagination">
                <button type="button" className="btn btn-ghost" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                  Previous
                </button>
                <span className="page-indicator">Page {page} of {totalPages}</span>
                <button type="button" className="btn btn-ghost" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <p className="eyebrow">No results</p>
            <h2 className="page-title">No fabrics match your filters</h2>
            <p>Try a different category, search term, or price range to see more of the collection.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery("");
                setMaxPriceKobo(null);
                handleCategory("all");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
