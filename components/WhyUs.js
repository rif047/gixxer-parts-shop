// Two short sections:
// 1. Why shop with us - three simple reasons.
// 2. How the assistant helps - this explains AI Connect in plain words.

export function WhyUs() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <p className="section-label">Why us</p>
        <h2>Small shop, parts we use ourselves</h2>

        <div className="points">
          <div className="point">
            <h3>Tested on a real Gixxer</h3>
            <p>Every part here is one I run on my own bike, so fit and quality are checked, not guessed.</p>
          </div>

          <div className="point">
            <h3>Honest sample prices</h3>
            <p>Prices are shown in BDT with no hidden charges. This is a demo shop, so prices are samples.</p>
          </div>

          <div className="point">
            <h3>Help before you buy</h3>
            <p>Not sure a part fits? Ask the assistant first. It only recommends parts that are really on this page.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AssistantHelp() {
  return (
    <section className="section section-dark" id="help">
      <div className="wrap">
        <p className="section-label section-label-light">Help</p>
        <h2>How the assistant helps</h2>

        <p className="help-text">
          Tap <strong>Ask about a part</strong> and ask in plain words, for
          example which engine oil suits your Gixxer. The answer runs on
          your own ChatGPT, Claude or Gemini account through TensorPass
          AI Connect. The shop holds no API key and pays nothing per answer.
        </p>

        <div className="points">
          <div className="point point-dark">
            <h3>1. Ask</h3>
            <p>Write your question in the chat, like you would ask a person at the counter.</p>
          </div>

          <div className="point point-dark">
            <h3>2. Connect your AI</h3>
            <p>Approve your own AI account once. Your account stays in your wallet, not on this site.</p>
          </div>

          <div className="point point-dark">
            <h3>3. Get a straight answer</h3>
            <p>The assistant picks only from the parts on this page, and asks your bike model when fit is unsure.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
