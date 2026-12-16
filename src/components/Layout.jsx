import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { useCart } from "../hooks/useCart.jsx";

export default function Layout() {
  const { notice } = useCart();

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <div className="container">{notice}</div>
        </div>
      )}
      <main id="main" className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
