// The price list. One row per product: name, short line, price.
// It reads the same list the chat reads, from lib/products.js.

import { products } from '../lib/products';

export function ProductList() {
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product.name} className="product-row">
          <div>
            <h3>{product.name}</h3>
            <p>{product.about}</p>
          </div>
          <p className="price">{product.price} BDT</p>
        </li>
      ))}
    </ul>
  );
}
