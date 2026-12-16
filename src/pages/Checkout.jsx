import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart.jsx";
import { formatPrice, formatYards } from "../lib/format.js";

const STORE_NAME = "Meenah Perfection Fabrics";
// WhatsApp number in international format (no +, no spaces).
const WHATSAPP_NUMBER = "2349078650535";
const ORDER_EMAIL = "meenahsperfection@gmail.com";

function lineLabel(item) {
  if (item.purchaseType === "bundle") {
    return `${item.name} (${item.color}) - Pre-cut bundle, ${item.yardsPerBundle} yds x ${item.quantity} pack${item.quantity === 1 ? "" : "s"}`;
  }
  return `${item.name} (${item.color}) - ${formatYards(item.quantity)} yd${Number(item.quantity) === 1 ? "" : "s"}`;
}

function buildOrderMessage({ customer, items, totalKobo, orderRef }) {
  const lines = [];
  lines.push(`New order - ${STORE_NAME}`);
  lines.push(`Order ref: ${orderRef}`);
  lines.push("");
  lines.push("Customer details:");
  lines.push(`Name: ${customer.fullName}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Email: ${customer.email}`);
  lines.push(`Delivery address: ${customer.address}`);
  if (customer.notes.trim()) lines.push(`Notes: ${customer.notes.trim()}`);
  lines.push("");
  lines.push("Items:");
  items.forEach((item, i) => {
    const lineTotal = item.unitPriceKobo * item.quantity;
    lines.push(`${i + 1}. ${lineLabel(item)} - ${formatPrice(lineTotal)}`);
  });
  lines.push("");
  lines.push(`Subtotal: ${formatPrice(totalKobo)}`);
  lines.push("Delivery: To be confirmed");
  lines.push(`Total (items): ${formatPrice(totalKobo)}`);
  lines.push("");
  lines.push("Please confirm availability and delivery fee. Thank you.");
  return lines.join("\n");
}

function makeOrderRef() {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MPF-${date}-${rand}`;
}

function validate(customer) {
  const errors = {};
  if (!customer.fullName.trim()) errors.fullName = "Full name is required.";
  if (!customer.phone.trim()) errors.phone = "Phone number is required.";
  else if (customer.phone.trim().replace(/\D/g, "").length < 10) errors.phone = "Enter a valid phone number.";
  if (!customer.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) errors.email = "Enter a valid email address.";
  if (!customer.address.trim()) errors.address = "Delivery address is required.";
  else if (customer.address.trim().length < 10) errors.address = "Please enter a full delivery address.";
  return errors;
}

export default function Checkout() {
  const { items, totalKobo, clearCart } = useCart();
  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null); // { ref, message, totalKobo, items }

  const orderRef = useMemo(() => makeOrderRef(), []);

  function setField(name, value) {
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (touched) {
      setErrors((prev) => {
        const next = { ...prev };
        const fresh = validate({ ...customer, [name]: value });
        if (fresh[name]) next[name] = fresh[name];
        else delete next[name];
        return next;
      });
    }
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
    const nextErrors = validate(customer);
    setErrors(nextErrors);
    setTouched(true);
    if (Object.keys(nextErrors).length > 0) return;
    if (items.length === 0) return;

    const message = buildOrderMessage({ customer, items, totalKobo, orderRef });
    setPlacedOrder({
      ref: orderRef,
      message,
      totalKobo,
      itemCount: items.length,
      customerName: customer.fullName.trim(),
    });
    clearCart();
  }

  function openWhatsApp() {
    if (!placedOrder) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(placedOrder.message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function openEmail() {
    if (!placedOrder) return;
    const subject = `Order ${placedOrder.ref} - ${STORE_NAME}`;
    const url = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(placedOrder.message)}`;
    window.location.href = url;
  }

  async function copyMessage() {
    if (!placedOrder) return;
    try {
      await navigator.clipboard.writeText(placedOrder.message);
      window.alert("Order details copied. You can paste them into any message.");
    } catch {
      window.alert("Could not copy automatically. Please use the WhatsApp or Email button instead.");
    }
  }

  if (placedOrder) {
    return (
      <div className="section checkout-page">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/cart">Cart</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Order placed</span>
          </nav>

          <div className="checkout-confirm">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Order placed</p>
            <h1 className="page-title">Thank you, {placedOrder.customerName.split(" ")[0]}.</h1>
            <p className="confirm-lead">
              Your order <span className="order-ref">{placedOrder.ref}</span> has been prepared.
              Send it to us on WhatsApp or by email to confirm availability, delivery fee, and payment.
            </p>

            <div className="confirm-card">
              <div className="confirm-row">
                <span>Order reference</span>
                <strong>{placedOrder.ref}</strong>
              </div>
              <div className="confirm-row">
                <span>Items</span>
                <strong>{placedOrder.itemCount}</strong>
              </div>
              <div className="confirm-row">
                <span>Total (items)</span>
                <strong>{formatPrice(placedOrder.totalKobo)}</strong>
              </div>
              <p className="confirm-note">Delivery fee is confirmed when we receive your order. Payment is arranged directly with {STORE_NAME} after confirmation.</p>
            </div>

            <div className="confirm-actions">
              <button type="button" className="btn btn-primary" onClick={openWhatsApp}>
                Send order via WhatsApp
              </button>
              <button type="button" className="btn btn-ghost" onClick={openEmail}>
                Send via Email
              </button>
              <button type="button" className="btn btn-ghost" onClick={copyMessage}>
                Copy order details
              </button>
            </div>

            <div className="confirm-message">
              <div className="confirm-message-head">
                <p className="field-label">Order message</p>
                <p className="confirm-message-hint">This is the message that will be sent.</p>
              </div>
              <pre className="order-message-preview">{placedOrder.message}</pre>
            </div>

            <div className="confirm-next">
              <p className="confirm-footnote">
                We’ll confirm your fabric availability and delivery details personally, so you can order with confidence.
              </p>
              <Link to="/shop" className="link-arrow">Continue shopping</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="section checkout-page">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Checkout</span>
          </nav>
          <div className="empty-state">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Checkout</p>
            <h1 className="page-title">Your cart is empty</h1>
            <p>Add some fabrics to your cart before checking out.</p>
            <Link to="/shop" className="btn btn-primary">Browse fabrics</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section checkout-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/cart">Cart</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Checkout</span>
        </nav>

        <div className="section-head">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Checkout</p>
          <h1 className="page-title">Complete your order</h1>
          <p className="page-sub">
            Enter your details below. After placing your order, you’ll send it to us to confirm availability, delivery fee, and payment.
          </p>
        </div>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handlePlaceOrder} noValidate>
            <div className="form-card">
              <div className="form-card-head">
                <p className="form-card-kicker">Step 1</p>
                <h2 className="form-card-title">Your details</h2>
                <p className="form-card-sub">We’ll use this to confirm your order and arrange delivery.</p>
              </div>

              <label className="field">
                <span className="field-label">Full name <span className="req">*</span></span>
                <input
                  className={errors.fullName ? "input input-error" : "input"}
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  placeholder="e.g. Amina Yusuf"
                  value={customer.fullName}
                  onChange={(e) => setField("fullName", e.target.value)}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "err-fullName" : undefined}
                />
                {errors.fullName && <span className="field-error" id="err-fullName">{errors.fullName}</span>}
              </label>

              <div className="form-row">
                <label className="field">
                  <span className="field-label">Phone number <span className="req">*</span></span>
                  <input
                    className={errors.phone ? "input input-error" : "input"}
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="e.g. 0801 234 5678"
                    value={customer.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                  />
                  {errors.phone && <span className="field-error" id="err-phone">{errors.phone}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Email address <span className="req">*</span></span>
                  <input
                    className={errors.email ? "input input-error" : "input"}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={customer.email}
                    onChange={(e) => setField("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                  />
                  {errors.email && <span className="field-error" id="err-email">{errors.email}</span>}
                </label>
              </div>

              <label className="field">
                <span className="field-label">Delivery address <span className="req">*</span></span>
                <textarea
                  className={errors.address ? "input input-textarea input-error" : "input input-textarea"}
                  name="address"
                  autoComplete="street-address"
                  placeholder="Street address, city, state"
                  rows={3}
                  value={customer.address}
                  onChange={(e) => setField("address", e.target.value)}
                  aria-invalid={!!errors.address}
                  aria-describedby={errors.address ? "err-address" : undefined}
                />
                {errors.address && <span className="field-error" id="err-address">{errors.address}</span>}
              </label>

              <label className="field">
                <span className="field-label">Order note <span className="field-optional">(optional)</span></span>
                <textarea
                  className="input input-textarea"
                  name="notes"
                  placeholder="Any extra details, e.g. preferred delivery time or color confirmation"
                  rows={3}
                  value={customer.notes}
                  onChange={(e) => setField("notes", e.target.value)}
                />
              </label>
            </div>

            <div className="checkout-trust">
              <p><span className="trust-dot" aria-hidden="true" />Your order is confirmed personally before payment.</p>
              <p><span className="trust-dot" aria-hidden="true" />Delivery fee is communicated clearly after review.</p>
            </div>

            <div className="form-actions">
              <Link to="/cart" className="btn btn-ghost">Back to cart</Link>
              <button type="submit" className="btn btn-primary">Place order</button>
            </div>
            <p className="secure-note checkout-note">
              No payment is collected on this page. After you place the order, you’ll send it to us to confirm availability, delivery fee, and payment.
            </p>
          </form>

          <aside className="cart-summary checkout-summary" aria-label="Order summary">
            <p className="summary-eyebrow">Summary</p>
            <h2 className="summary-title">Order summary</h2>
            <ul className="summary-items">
              {items.map((item) => {
                const lineTotal = item.unitPriceKobo * item.quantity;
                return (
                  <li key={`${item.variantId}::${item.bundleId || "yard"}`} className="summary-item">
                    <div className="summary-item-media">
                      {item.image ? <img src={item.image} alt={item.name} /> : <div className="image-fallback" />}
                    </div>
                    <div className="summary-item-body">
                      <p className="summary-item-name">{item.name}</p>
                      <p className="summary-item-meta">
                        {item.color} · {item.purchaseType === "bundle"
                          ? `${item.yardsPerBundle} yds bundle x ${item.quantity}`
                          : `${formatYards(item.quantity)} yd${Number(item.quantity) === 1 ? "" : "s"}`}
                      </p>
                    </div>
                    <p className="summary-item-price">{formatPrice(lineTotal)}</p>
                  </li>
                );
              })}
            </ul>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(totalKobo)}</span>
              </div>
              <div className="summary-row summary-row-muted">
                <span>Delivery</span>
                <span>Confirmed after order</span>
              </div>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(totalKobo)}</strong>
            </div>
            <p className="secure-note">Prices in Naira (₦). You’ll confirm final delivery and payment with us directly.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
