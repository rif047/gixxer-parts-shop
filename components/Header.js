// The top bar: shop name on the left, three links on the right.
// The links jump to sections on the same page.

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="shop-name" href="#top">
          Gixxer Parts Shop
        </a>

        <nav className="nav">
          <a href="#parts">Parts</a>
          <a href="#about">About</a>
          <a href="#help">Help</a>
        </nav>
      </div>
    </header>
  );
}
