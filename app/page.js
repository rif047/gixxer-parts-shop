// The home page. Read it top to bottom and you see the whole site:
// header, hero, products, why us, assistant help, footer, chat.
//
// This is a server component, so the product list arrives as HTML
// from the server. Only the chat runs in the browser.

import { products } from '../lib/products';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { WhyUs, AssistantHelp } from '../components/WhyUs';
import { Footer } from '../components/Footer';
import { ShopChat } from './ShopChat';

export default function Home() {
  return (
    <div id="top">
      <Header />
      <Hero />

      <main>
        <section className="section" id="products">
          <div className="wrap">
            <p className="section-label">Products</p>
            <h2>Parts in stock</h2>
            <p className="section-text">
              Six parts, checked for the Gixxer 150. Sample prices in BDT.
            </p>

            <div className="grid">
              {products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </div>
        </section>

        <WhyUs />
        <AssistantHelp />
      </main>

      <Footer />

      {/* The AI Connect chat. Its button stays at the bottom corner. */}
      <ShopChat />
    </div>
  );
}
