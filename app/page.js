// The whole page, top to bottom.
// Each section is a small component in the components folder.
// This is a server component. Only the chat runs in the browser.

import { products } from '../lib/products';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { Assistant } from '../components/Assistant';
import { Footer } from '../components/Footer';
import { ShopChat } from './ShopChat';

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />

        <section className="parts" id="parts">
          <p className="label">Parts</p>
          <h2>Everyday parts, kept in stock</h2>
          <div className="grid">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        <Assistant />

        <section className="about" id="about">
          <p className="label">About</p>
          <h2>About this shop</h2>
          <p>
            This is a demo page, made to show a small shop with an AI
            assistant. The parts and prices are samples. The assistant is
            real, and it reads the same product list you see above.
          </p>
        </section>
      </main>
      <Footer />
      <ShopChat />
    </div>
  );
}
