import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart.jsx";
import { formatPrice, formatYards } from "../lib/format.js";
import { cartKey } from "../lib/cart.js";

function lineUnit(item) {
  if (item.purchaseType === "bundle") return "/ bundle";
  return "/ yard";
}

export default function Cart() {
  const { items, totalKobo, updateQuantity, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="section cart-page">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Cart</span>
          </nav>
          <div className="empty-state">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Your cart</p>
            <h1 className="page-title">Your cart is empty</h1>
            <p>Beautiful fabrics are waiting. Find something you love and start your next project.</p>
            <Link to="/shop" className="btn btn-primary">Browse fabrics</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section cart-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Cart</span>
        </nav>

        <div className="section-head section-head-row cart-header">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Your cart</p>
            <h1 className="page-title">Ready when you are</h1>
            <p className="page-sub">Review your selections, adjust quantities, and proceed when everything looks right.</p>
          </div>
          <div className="cart-header-meta">
            <p className="result-count"><span className="result-count-number">{items.length}</span> item{items.length === 1 ? "" : "s"}</p>
            <button type="button" className="btn-link-danger" onClick={clearCart}>Clear cart</button>
          </div>
        </div>

        <div className="cart-layout">
          <div className="cart-items" aria-label="Cart items">
            {items.map((item) => {
              const key = cartKey(item.variantId, item.bundleId);
              const lineTotal = item.unitPriceKobo * item.quantity;
              const step = item.purchaseType === "bundle" ? 1 : 0.5;
              const min = item.purchaseType === "bundle" ? 1 : 0.5;
              return (
                <article className="cart-item" key={key}>
                  <Link to={`/product/${item.slug}`} className="cart-item-media">
                    {item.image ? (
                      <img src={item.image} alt={item.name} loading="lazy" />
                    ) : (
                      <div className="image-fallback" />
                    )}
                  </Link>
                  <div className="cart-item-body">
                    <div className="cart-item-top">
                      <div>
                        <p className="product-color">{item.color}</p>
                        <h2 className="cart-item-name">
                          <Link to={`/product/${item.slug}`}>{item.name}</Link>
                        </h2>
                        <p className="cart-item-variant">
                          {item.purchaseType === "bundle" ? (
                            <span className="chip">Pre-cut bundle · {item.yardsPerBundle} yards</span>
                          ) : (
                            <span className="chip">By the yard</span>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeItem(item.variantId, item.bundleId)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div className="cart-qty">
                        <span className="field-label">
                          {item.purchaseType === "bundle" ? "Packs" : "Yards"}
                        </span>
                        <div className="qty-control qty-control-sm">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(item.variantId, item.bundleId, item.quantity - step)}
                            disabled={item.quantity <= min}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            className="input qty-input"
                            min={min}
                            max={item.maxQuantity}
                            step={step}
                            value={item.quantity}
                            onChange={(e) => {
                              const n = Number(e.target.value);
                              if (!Number.isNaN(n)) updateQuantity(item.variantId, item.bundleId, n);
                            }}
                          />
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(item.variantId, item.bundleId, item.quantity + step)}
                            disabled={item.quantity >= item.maxQuantity}
                          >
                            +
                          </button>
                        </div>
                        <span className="cart-max-note">
                          {item.purchaseType === "bundle"
                            ? `Max ${item.maxQuantity} pack${item.maxQuantity === 1 ? "" : "s"}`
                            : `Max ${formatYards(item.maxQuantity)} yds`}
                        </span>
                      </div>

                      <div className="cart-price-block">
                        <p className="cart-unit">{formatPrice(item.unitPriceKobo)} <span className="price-unit">{lineUnit(item)}</span></p>
                        <p className="cart-line-total">{formatPrice(lineTotal)}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary">
            <p className="summary-eyebrow">Summary</p>
            <h2 className="summary-title">Order summary</h2>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Items</span>
                <span>{items.length}</span>
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(totalKobo)}</span>
              </div>
              <div className="summary-row summary-row-muted">
                <span>Delivery</span>
                <span>Calculated at confirmation</span>
              </div>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(totalKobo)}</strong>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-full">Proceed to checkout</Link>
            <Link to="/shop" className="btn btn-ghost btn-full">Continue shopping</Link>
            <div className="summary-assurance">
              <p>Prices in Naira (₦). Final total is confirmed at checkout.</p>
              <p>Need help? Reach us on Instagram <a className="inline-link" href="https://www.instagram.com/Meenah-perfections-Fabrics/" target="_blank" rel="noopener noreferrer">@Meenah-perfections-Fabrics</a>.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
