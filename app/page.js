// The home page. Read it top to bottom and you see the whole site:
// header, a short intro, the price list, a note about the
// assistant, footer, chat.
//
// This is a server component, so the product list arrives as HTML
// from the server. Only the chat runs in the browser.

import { Header } from '../components/Header';
import { ProductList } from '../components/ProductList';
import { Footer } from '../components/Footer';
import { ShopChat } from './ShopChat';

export default function Home() {
  return (
    <div id="top">
      <Header />

      <main className="wrap">
        <section className="intro">
          <h1>Parts for the Suzuki Gixxer 150</h1>
          <p>
            We sell a small range of parts for the Gixxer 150 and similar
            bikes. These are the parts we use on our own bikes. Prices are
            sample prices for this demo.
          </p>
          <p>
            If you are not sure which part fits your bike, use the
            assistant at the bottom of the page. It knows this list and
            will ask for your bike model if it is not sure.
          </p>
        </section>

        <section id="parts">
          <h2>Parts and prices</h2>
          <ProductList />
        </section>

        <section id="about">
          <h2>About this shop</h2>
          <p>
            This is a demo shop, not a real store. It was built to try
            TensorPass AI Connect on a small, real page. The parts and
            prices are examples.
          </p>
        </section>

        <section id="help">
          <h2>How the assistant works</h2>
          <p>
            The assistant is TensorPass AI Connect. It works in three
            steps:
          </p>
          <ol>
            <li>You tap "Ask about a part" and write your question.</li>
            <li>
              You connect your own AI account, for example ChatGPT,
              Claude or Gemini, through AI Wallet. You can also sign in
              with OpenRouter or TensorPass.
            </li>
            <li>
              The answer comes from your account. The shop holds no API
              key and pays nothing for the answer.
            </li>
          </ol>
          <p>
            The assistant only recommends parts from the list above. If
            it is not sure a part fits, it asks for your bike model and
            year first.
          </p>
        </section>
      </main>

      <Footer />

      {/* The AI Connect chat. Its button stays at the bottom corner. */}
      <ShopChat />
    </div>
  );
}
