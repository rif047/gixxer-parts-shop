// Top of the page: a thin dark bar, then the shop name and menu.
export function Header() {
  return (
    <>
      <div className="top-bar">Demo shop. Prices are sample prices.</div>
      <header className="header">
        <a className="shop-name" href="#top">Gixxer Parts Shop</a>
        <nav className="menu">
          <a href="#parts">Parts</a>
          <a href="#about">About</a>
          <a href="#help">Help</a>
        </nav>
      </header>
    </>
  );
}
