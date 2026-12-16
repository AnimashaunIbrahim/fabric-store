import { Link } from "react-router-dom";
import { getFeaturedProducts } from "../services/productService.js";
import { heroImage } from "../data/catalog.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const featured = getFeaturedProducts(4);

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Meenah Perfection Fabrics
            </p>
            <h1 className="hero-title">Quality raw fabrics for every creation.</h1>
            <p className="hero-lead">
              Shop beautiful raw chiffon, crepe, linen, lace, denim, silk and satin &mdash; sold by the yard or in
              pre-cut bundles. True color, honest pricing, delivered with care.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">Shop fabrics</Link>
              <a href="#featured" className="btn btn-ghost">Explore featured</a>
            </div>
            <div className="hero-trust" aria-label="Store highlights">
              <span className="trust-item"><span className="trust-dot" aria-hidden="true" />Raw fabrics, sold by the yard</span>
              <span className="trust-item"><span className="trust-dot" aria-hidden="true" />Carefully sourced</span>
              <span className="trust-item"><span className="trust-dot" aria-hidden="true" />Order confirmed personally</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src={heroImage}
                alt="Luxurious emerald, champagne, wine and blush fabrics draped together"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hero-note">
              <span className="hero-note-label">New in</span>
              <span className="hero-note-text">Silk &amp; Satin arrivals</span>
            </div>
            <div className="hero-aside" aria-hidden="true">
              <span className="hero-aside-line" />
              <span className="hero-aside-text">Raw fabrics, beautifully sourced</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <p className="eyebrow">Shop by type</p>
              <h2 className="section-title">Find the right material</h2>
              <p className="section-lead">From airy chiffon to structured crepe, choose the raw fabric that fits your next design.</p>
            </div>
            <Link to="/shop" className="link-arrow">Browse all fabrics</Link>
          </div>
          <div className="category-grid">
            {[
              { name: "Chiffon", slug: "chiffon", note: "Light & airy" },
              { name: "Crepe", slug: "crepe", note: "Smooth & structured" },
              { name: "Linen", slug: "linen", note: "Cool & natural" },
              { name: "Lace", slug: "lace", note: "Detailed & elegant" },
              { name: "Denim", slug: "denim", note: "Durable & classic" },
              { name: "Silk", slug: "silk", note: "Soft & luxurious" },
              { name: "Satin", slug: "satin", note: "Glossy & fluid" },
            ].map((c, index) => (
              <Link key={c.slug} to={`/shop?category=${c.slug}`} className="category-card">
                <span className="category-card-index">0{index + 1}</span>
                <span className="category-card-name">{c.name}</span>
                <span className="category-card-note">{c.note}</span>
                <span className="category-card-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="featured">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <p className="eyebrow">Handpicked</p>
              <h2 className="section-title">Featured fabrics</h2>
              <p className="section-lead">A few favorites from the collection, selected for quality, drape, and finish.</p>
            </div>
            <Link to="/shop" className="link-arrow">View all fabrics</Link>
          </div>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="container cta-banner">
          <div className="cta-copy">
            <p className="eyebrow">Made for your next project</p>
            <h2 className="section-title">The right fabric changes everything.</h2>
            <p className="section-lead">Whether you’re sewing for a celebration, a client, or everyday elegance &mdash; start with raw materials you’ll love working with.</p>
          </div>
          <div className="cta-action">
            <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why shop with us</p>
            <h2 className="section-title">Thoughtful details, from browse to delivery</h2>
          </div>
          <div className="value-strip">
            <div className="value-item">
              <span className="value-number">01</span>
              <h3>True to life</h3>
              <p>Clear photos that show real color and texture, so you know what you're getting before you order.</p>
            </div>
            <div className="value-item">
              <span className="value-number">02</span>
              <h3>Priced your way</h3>
              <p>Buy exactly the yards you need, or pick a pre-cut bundle for better value and easier planning.</p>
            </div>
            <div className="value-item">
              <span className="value-number">03</span>
              <h3>Order with confidence</h3>
              <p>Accurate stock, clear totals, and personal order confirmation so your fabric is ready when you are.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
