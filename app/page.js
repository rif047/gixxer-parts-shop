// The shop page. It shows the products and puts the chat on the page.
// This is a server component, so the product list is in the HTML
// the server sends, and only the chat runs in the browser.

import { products } from '../lib/products';
import { ShopChat } from './ShopChat';

export default function Home() {
  return (
    <main>
      <header>
        <h1>Gixxer Parts Shop</h1>
        <p>
          Small shop, honest parts for Suzuki Gixxer and similar 150cc bikes.
          Not sure which part fits your bike? Tap{' '}
          <strong>Ask about a part</strong> and the assistant will help.
          It answers with your own AI account, so it costs the shop nothing.
        </p>
      </header>

      <section className="grid">
        {products.map((item) => (
          <article key={item.name} className="card">
            <h2>{item.name}</h2>
            <p>{item.about}</p>
            <p className="price">{item.price} BDT</p>
          </article>
        ))}
      </section>

      <footer>
        <p>Demo shop page built with TensorPass AI Connect. Prices are sample prices.</p>
      </footer>

      <ShopChat />
    </main>
  );
}
