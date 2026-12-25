// One product card. The page makes one of these for every
// product in lib/products.js. The picture area is pure CSS:
// a blue gradient with the product's two letters on it.

export function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card-picture">
        <span className="card-mark">{product.mark}</span>
        <span className="card-tag">{product.tag}</span>
      </div>

      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.about}</p>

        <div className="card-foot">
          <span className="price">{product.price} BDT</span>
          <span className="card-note">Sample price</span>
        </div>
      </div>
    </article>
  );
}
