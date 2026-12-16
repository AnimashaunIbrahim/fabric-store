import { Link, NavLink } from "react-router-dom";
import { useCart } from "../hooks/useCart.jsx";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Meenah Perfection Fabrics home">
          <span className="brand-mark">MPF</span>
          <span className="brand-name">
            <span className="brand-title">Meenah Perfection</span>
            <span className="brand-sub">Fabrics</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Home</NavLink>
          <NavLink to="/shop" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Shop</NavLink>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? "nav-link cart-link active" : "nav-link cart-link")}>
            Cart
            <span className="cart-badge" aria-label={`${count} items in cart`}>{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
