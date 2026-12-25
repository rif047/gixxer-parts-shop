// The top bar of the site. It stays at the top when you scroll,
// and its links jump to sections on the same page.

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="logo" href="#top">
          <span className="logo-mark">G</span>
          <span className="logo-text">
            Gixxer Parts Shop
            <small>Honest parts, honest prices</small>
          </span>
        </a>

        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#why">Why us</a>
          <a href="#help">Help</a>
        </nav>
      </div>
    </header>
  );
}
