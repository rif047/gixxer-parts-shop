// One product card: photo, name, one line about it, price.
// The page makes one card for each product in lib/products.js.
export function ProductCard({ product }) {
  return (
    <article className="card">
      <img className="card-photo" src={product.image} alt={product.name} />
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.about}</p>
        <div className="card-bottom">
          <span className="price">{product.price} BDT</span>
          <a className="text-link" href="#help">Ask about this</a>
        </div>
      </div>
    </article>
  );
}
