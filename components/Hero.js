// First section: words on the left, a photo of the bike on the right.
// On a phone they stack, words first, photo below.
export function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="label">Suzuki Gixxer 150</p>
        <h1>Parts that fit your Gixxer, without asking around.</h1>
        <p className="hero-about">
          We keep a small range of everyday parts for the Gixxer 150 and
          similar bikes. If you are not sure which part fits, ask the
          assistant at the bottom of this page.
        </p>
        <div className="hero-buttons">
          <a className="button" href="#parts">Browse parts</a>
          <a className="text-link" href="#help">How the assistant works</a>
        </div>
      </div>
      {/* Plain img tag, not next/image. The photo is a local file,
          so a simple img keeps the code easy to read. */}
      <img
        className="hero-photo"
        src="/images/hero.jpg"
        alt="Red and black Suzuki Gixxer motorcycle"
      />
    </section>
  );
}
