import { Link } from "react-router-dom";
import { formatPrice } from "../lib/format.js";

export default function ProductCard({ product }) {
  const { variant, category, image } = product;
  const outOfStock = !variant || variant.stockYards <= 0;

  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="product-media" aria-label={`View ${product.name}`}>
        {image ? (
          <img src={image.url} alt={image.altText || `${product.name} raw fabric`} loading="lazy" />
        ) : (
          <div className="image-fallback" aria-hidden="true" />
        )}
        {category && <span className="product-tag">{category.name}</span>}
      </Link>
      <div className="product-body">
        <p className="product-color">{variant?.color}</p>
        <h3 className="product-name">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-price">
          {formatPrice(variant.pricePerYardKobo)} <span className="price-unit">/ yard</span>
        </p>
        <div className="product-meta">
          <span className={outOfStock ? "stock stock-out" : "stock stock-in"}>
            {outOfStock ? "Out of stock" : `${variant.stockYards} yds available`}
          </span>
        </div>
      </div>
    </article>
  );
}

