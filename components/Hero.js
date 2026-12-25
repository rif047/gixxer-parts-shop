// The big first section. It says what the shop is,
// and gives two buttons: see the parts, or ask the assistant.

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="hero-badge">For Suzuki Gixxer and similar 150cc bikes</p>

        <h1>The right part for your bike, without the guesswork.</h1>

        <p className="hero-text">
          A small shop with the parts I use on my own Gixxer. Not sure which
          part fits your bike? Ask the assistant. It answers with your own
          AI account, so it costs the shop nothing.
        </p>

        <div className="hero-buttons">
          <a className="button button-solid" href="#products">
            Browse parts
          </a>
          <a className="button button-outline" href="#help">
            Ask the assistant
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>6</strong>
            <span>parts in stock</span>
          </div>
          <div>
            <strong>150cc</strong>
            <span>Gixxer fit checked</span>
          </div>
          <div>
            <strong>Same day</strong>
            <span>dispatch on demo orders</span>
          </div>
        </div>
      </div>
    </section>
  );
}
