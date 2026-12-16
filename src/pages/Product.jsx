import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductBySlug } from "../services/productService.js";
import { formatPrice, formatYards } from "../lib/format.js";
import { useCart } from "../hooks/useCart.jsx";

export default function Product() {
  const { slug } = useParams();
  const product = useMemo(() => getProductBySlug(slug), [slug]);
  const { addItem } = useCart();

  const [purchaseType, setPurchaseType] = useState("yard"); // 'yard' | 'bundle'
  const [selectedBundleId, setSelectedBundleId] = useState("");
  const [yards, setYards] = useState(2);
  const [packs, setPacks] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  useEffect(() => {
    if (product?.bundles?.length) {
      setSelectedBundleId(product.bundles[0].id);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="section">
        <div className="container empty-state">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Not found</p>
          <h1 className="page-title">This fabric could not be found</h1>
          <p>It may have been removed or the link may be incorrect.</p>
          <Link to="/shop" className="btn btn-primary">Back to shop</Link>
        </div>
      </div>
    );
  }

  const { variant, category, images, bundles } = product;
  const selectedBundle = bundles.find((b) => b.id === selectedBundleId) || bundles[0] || null;
  const mainImage = images[0];

  const maxYards = variant?.stockYards ?? 0;
  const yardUnit = 0.5;
  const canBuyYards = maxYards >= yardUnit;
  const canBuyBundle = selectedBundle && selectedBundle.stockCount > 0;

  const unitPriceKobo = purchaseType === "bundle" && selectedBundle ? selectedBundle.priceKobo : variant.pricePerYardKobo;
  const lineTotalKobo = unitPriceKobo * (purchaseType === "bundle" ? packs : yards);

  function clampYards(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return yardUnit;
    const rounded = Math.round(n / yardUnit) * yardUnit;
    return Math.max(yardUnit, Math.min(rounded, maxYards));
  }

  function handleAddToCart() {
    if (!variant) return;
    if (purchaseType === "bundle") {
      if (!selectedBundle || selectedBundle.stockCount < 1) return;
      addItem(
        {
          variantId: variant.id,
          bundleId: selectedBundle.id,
          name: product.name,
          color: variant.color,
          image: mainImage?.url || "",
          slug: product.slug,
          purchaseType: "bundle",
          yardsPerBundle: selectedBundle.yards,
          unitPriceKobo: selectedBundle.priceKobo,
          maxQuantity: selectedBundle.stockCount,
        },
        packs
      );
    } else {
      if (maxYards < yardUnit) return;
      addItem(
        {
          variantId: variant.id,
          bundleId: null,
          name: product.name,
          color: variant.color,
          image: mainImage?.url || "",
          slug: product.slug,
          purchaseType: "yard",
          yardsPerBundle: null,
          unitPriceKobo: variant.pricePerYardKobo,
          maxQuantity: maxYards,
        },
        yards
      );
    }
  }

  const addDisabled =
    !variant ||
    (purchaseType === "bundle" ? !canBuyBundle : !canBuyYards);

  return (
    <div className="section product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          {category && <Link to={`/shop?category=${category.slug}`}>{category.name}</Link>}
          {category && <span aria-hidden="true">/</span>}
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail">
          <div className="product-gallery">
            <div className="product-gallery-main">
              {mainImage ? (
                <img src={mainImage.url} alt={mainImage.altText || `${product.name} raw fabric`} />
              ) : (
                <div className="image-fallback image-fallback-large" />
              )}
              {category && <span className="product-gallery-tag">{category.name}</span>}
            </div>
            <div className="gallery-meta">
              <p className="gallery-note">Photos show the raw fabric color and texture. Color may vary slightly by screen.</p>
              <p className="gallery-note gallery-note-soft">Need help choosing? Message us on Instagram before ordering.</p>
            </div>
          </div>

          <div className="product-info">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />{category?.name || "Fabric"}</p>
            <h1 className="product-title">{product.name}</h1>
            <div className="product-topline">
              <p className="product-color-detail">Color: <strong>{variant.color}</strong></p>
              <span className={maxYards > 0 ? "stock-pill stock-pill-in" : "stock-pill stock-pill-out"}>
                {maxYards > 0 ? "In stock" : "Out of stock"}
              </span>
            </div>
            <p className="product-price-large">
              {formatPrice(variant.pricePerYardKobo)} <span className="price-unit">/ yard</span>
            </p>
            <p className="product-description">{product.description}</p>

            <dl className="specs">
              <div className="spec"><dt>Composition</dt><dd>{product.composition}</dd></div>
              <div className="spec"><dt>Width</dt><dd>{product.widthCm} cm</dd></div>
              <div className="spec"><dt>Availability</dt><dd>{maxYards > 0 ? `${formatYards(maxYards)} yards in stock` : "Out of stock"}</dd></div>
              <div className="spec"><dt>Purchase</dt><dd>{bundles.length > 0 ? "By the yard or pre-cut bundle" : "By the yard"}</dd></div>
            </dl>

            <div className="purchase-box">
              <div className="purchase-box-head">
                <div>
                  <p className="purchase-box-title">Order this fabric</p>
                  <p className="purchase-box-sub">Choose your preferred purchase option below.</p>
                </div>
              </div>

              <div className="purchase-type">
                <span className="field-label">Buy as</span>
                <div className="segmented" role="radiogroup" aria-label="Purchase type">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={purchaseType === "yard"}
                    className={purchaseType === "yard" ? "seg active" : "seg"}
                    onClick={() => setPurchaseType("yard")}
                  >
                    By the yard
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={purchaseType === "bundle"}
                    className={purchaseType === "bundle" ? "seg active" : "seg"}
                    onClick={() => setPurchaseType("bundle")}
                    disabled={bundles.length === 0}
                    title={bundles.length === 0 ? "No pre-cut bundles for this fabric" : undefined}
                  >
                    Pre-cut bundle
                  </button>
                </div>
              </div>

              {purchaseType === "yard" ? (
                <div className="purchase-config">
                  <label className="field">
                    <span className="field-label">Yards</span>
                    <div className="qty-control">
                      <button type="button" className="qty-btn" aria-label="Reduce yards" onClick={() => setYards((y) => clampYards(y - yardUnit))} disabled={!canBuyYards}>-</button>
                      <input
                        type="number"
                        className="input qty-input"
                        min={yardUnit}
                        max={maxYards}
                        step={yardUnit}
                        value={yards}
                        onChange={(e) => setYards(clampYards(e.target.value))}
                        disabled={!canBuyYards}
                      />
                      <button type="button" className="qty-btn" aria-label="Increase yards" onClick={() => setYards((y) => clampYards(y + yardUnit))} disabled={!canBuyYards || yards >= maxYards}>+</button>
                    </div>
                  </label>
                  <p className="purchase-note">
                    {canBuyYards ? `Available: ${formatYards(maxYards)} yards. Sold in ${yardUnit}-yard steps.` : "Currently out of stock."}
                  </p>
                </div>
              ) : (
                <div className="purchase-config">
                  {bundles.length > 0 ? (
                    <>
                      <label className="field">
                        <span className="field-label">Bundle size</span>
                        <select className="input" value={selectedBundle?.id || ""} onChange={(e) => setSelectedBundleId(e.target.value)}>
                          {bundles.map((b) => (
                            <option key={b.id} value={b.id} disabled={b.stockCount < 1}>
                              {b.yards} yards - {formatPrice(b.priceKobo)} {b.stockCount < 1 ? "(sold out)" : `(${b.stockCount} left)`}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="field">
                        <span className="field-label">Packs</span>
                        <div className="qty-control">
                          <button type="button" className="qty-btn" aria-label="Reduce packs" onClick={() => setPacks((p) => Math.max(1, p - 1))} disabled={!canBuyBundle}>-</button>
                          <input
                            type="number"
                            className="input qty-input"
                            min={1}
                            max={selectedBundle?.stockCount || 1}
                            step={1}
                            value={packs}
                            onChange={(e) => {
                              const n = Number(e.target.value);
                              if (Number.isNaN(n)) return;
                              setPacks(Math.max(1, Math.min(Math.floor(n), selectedBundle?.stockCount || 1)));
                            }}
                            disabled={!canBuyBundle}
                          />
                          <button type="button" className="qty-btn" aria-label="Increase packs" onClick={() => setPacks((p) => Math.min((selectedBundle?.stockCount || 1), p + 1))} disabled={!canBuyBundle || packs >= (selectedBundle?.stockCount || 1)}>+</button>
                        </div>
                      </label>
                      <p className="purchase-note">
                        {selectedBundle ? `Each pack contains ${selectedBundle.yards} yards. ${selectedBundle.stockCount} pack${selectedBundle.stockCount === 1 ? "" : "s"} available.` : "No bundle selected."}
                      </p>
                    </>
                  ) : (
                    <p className="purchase-note">No pre-cut bundles for this fabric yet. You can buy by the yard.</p>
                  )}
                </div>
              )}

              <div className="purchase-summary">
                <div className="purchase-total">
                  <span>Total</span>
                  <strong>{formatPrice(lineTotalKobo)}</strong>
                </div>
                <button type="button" className="btn btn-primary btn-full" onClick={handleAddToCart} disabled={addDisabled}>
                  {addDisabled ? "Unavailable" : "Add to cart"}
                </button>
                <p className="secure-note">Price is calculated from the selected option. Final order is confirmed before payment.</p>
              </div>
            </div>

            <div className="product-assurance">
              <div className="assurance-item">
                <span className="assurance-label">Quality</span>
                <p>Carefully selected fabrics with clear descriptions.</p>
              </div>
              <div className="assurance-item">
                <span className="assurance-label">Ordering</span>
                <p>Simple checkout with personal confirmation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

