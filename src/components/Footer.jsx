import { Link } from "react-router-dom";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand-block">
            <p className="footer-brand">Meenah Perfection Fabrics</p>
            <p className="footer-note">Quality raw fabrics by the yard and in pre-cut bundles, chosen for makers who care about the finish.</p>
            <div className="footer-social">
              <a
                className="footer-link"
                href="https://wa.me/2349078650535"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Meenah Perfection Fabrics on WhatsApp"
              >
                <svg className="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.86L4 20l3.77-.66A8.5 8.5 0 1 0 12 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M9.4 8.7c.2-.45.4-.46.6-.47h.5c.17 0 .45.06.69.53.24.46.82 1.6.9 1.72.07.12.12.27.02.44-.1.18-.15.28-.3.43-.15.16-.32.35-.45.47-.15.13-.3.28-.13.57.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.14.47.12.65-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.7.8 1.99.95.3.14.5.22.57.35.07.12.07.72-.17 1.42-.24.7-1.42 1.36-1.94 1.4-.5.05-.96.23-3.24-.67-2.74-1.08-4.5-3.9-4.64-4.09-.14-.18-1.1-1.47-1.1-2.8 0-1.34.7-2  .95-2.27Z" fill="currentColor"/>
                </svg>
                <span>WhatsApp: 09078650535</span>
              </a>
              <a
                className="footer-link"
                href="https://www.instagram.com/Meenah-perfections-Fabrics/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Meenah Perfection Fabrics on Instagram"
              >
                <svg className="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="17.3" cy="6.7" r="1" fill="currentColor"/>
                </svg>
                <span>@Meenah-perfections-Fabrics</span>
              </a>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <p className="footer-heading">Shop</p>
              <ul className="footer-list">
                <li><Link className="footer-text-link" to="/shop">All fabrics</Link></li>
                <li><Link className="footer-text-link" to="/shop?category=chiffon">Chiffon</Link></li>
                <li><Link className="footer-text-link" to="/shop?category=linen">Linen</Link></li>
                <li><Link className="footer-text-link" to="/shop?category=silk">Silk &amp; Satin</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Orders</p>
              <ul className="footer-list">
                <li><Link className="footer-text-link" to="/cart">Your cart</Link></li>
                <li><Link className="footer-text-link" to="/checkout">Checkout</Link></li>
              </ul>
              <p className="footer-small-note">Delivery fee and payment are confirmed directly after your order is placed.</p>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Fabrics</p>
              <p className="footer-fabrics">Chiffon · Crepe · Linen · Lace · Denim · Silk · Satin</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-small">© {YEAR} Meenah Perfection Fabrics. All rights reserved.</p>
          <p className="footer-small">Prices shown per yard or per bundle.</p>
        </div>
      </div>
    </footer>
  );
}
