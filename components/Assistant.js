// Explains the chat assistant in plain words.
// The right side shows one example question and answer as plain text,
// so visitors see what the assistant does before they open the chat.
export function Assistant() {
  return (
    <section className="assistant" id="help">
      <div>
        <p className="label">Help</p>
        <h2>How the assistant works</h2>
        <p>
          The assistant at the bottom of this page answers questions about
          the parts above. It only recommends parts from this list, and it
          asks for your bike model when fit is not clear.
        </p>
        <p>
          It runs on TensorPass AI Connect. Each answer uses the
          visitor&apos;s own AI account, through AI Wallet or a sign-in.
          The shop holds no API key and pays nothing per answer.
        </p>
      </div>
      <div className="example">
        <p className="example-label">Example</p>
        <p><strong>Visitor:</strong> Which engine oil is right for my Gixxer?</p>
        <p>
          <strong>Assistant:</strong> The 10W-40 full synthetic on this page
          suits 150cc bikes like the Gixxer. Change it every 3,000 km.
          Which year is your bike?
        </p>
      </div>
    </section>
  );
}
