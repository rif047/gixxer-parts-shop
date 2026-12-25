// The bottom of the site. Shop name, a short line,
// and a note that this is a demo with sample prices.

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <p className="footer-name">Gixxer Parts Shop</p>
          <p className="footer-text">
            Demo shop page built with TensorPass AI Connect. Prices are
            sample prices.
          </p>
        </div>

        <nav className="nav nav-footer">
          <a href="#products">Products</a>
          <a href="#why">Why us</a>
          <a href="#help">Help</a>
        </nav>
      </div>
    </footer>
  );
}
