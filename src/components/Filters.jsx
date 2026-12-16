import { listCategories } from "../services/productService.js";
import { formatPrice } from "../lib/format.js";

const priceOptions = [
  { label: "Any price", value: "" },
  { label: "Under ₦5,000 / yd", value: 500000 },
  { label: "Under ₦7,000 / yd", value: 700000 },
  { label: "Under ₦10,000 / yd", value: 1000000 },
];

export default function Filters({ filters, setCategory, setQuery, setMaxPriceKobo, setSort, resultCount }) {
  const categories = listCategories();

  return (
    <div className="filters">
      <div className="filters-top">
        <div className="filters-heading">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />The collection</p>
          <h1 className="page-title">Find your perfect fabric</h1>
          <p className="page-sub">Browse our raw fabrics by type, color, or name — sold by the yard or in pre-cut bundles.</p>
        </div>
        <div className="filters-meta">
          <p className="result-count"><span className="result-count-number">{resultCount}</span> fabric{resultCount === 1 ? "" : "s"}</p>
        </div>
      </div>

      <div className="filters-panel">
        <div className="filters-bar">
          <label className="field field-grow">
            <span className="field-label">Search</span>
            <input
              type="search"
              className="input"
              placeholder="Search name, color, or type..."
              value={filters.query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field-label">Max price</span>
            <select
              className="input"
              value={filters.maxPriceKobo ?? ""}
              onChange={(e) => setMaxPriceKobo(e.target.value ? Number(e.target.value) : null)}
            >
              {priceOptions.map((opt) => (
                <option key={opt.label} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field-label">Sort</span>
            <select className="input" value={filters.sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>

        <div className="filters-categories">
          <span className="field-label">Category</span>
          <div className="category-pills" aria-label="Category filters">
            <button
              type="button"
              className={filters.category === "all" ? "pill active" : "pill"}
              onClick={() => setCategory("all")}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={filters.category === c.slug ? "pill active" : "pill"}
                onClick={() => setCategory(c.slug)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {filters.maxPriceKobo && (
          <p className="active-filter-note">Showing fabrics up to {formatPrice(filters.maxPriceKobo)} per yard.</p>
        )}
      </div>
    </div>
  );
}

