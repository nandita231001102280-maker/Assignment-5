import { useCart } from "../context/CartContext.jsx";

const products = [
  { id: 1, name: "Keyboard", price: 799 },
  { id: 2, name: "Mouse", price: 399 },
  { id: 3, name: "Headphones", price: 1499 },
  { id: 4, name: "USB Drive 64 GB", price: 549 },
];

export default function ProductList() {
  const { dispatch } = useCart();

  return (
    <section className="products">
      {products.map((p) => (
        <article key={p.id}>
          <h2>{p.name}</h2>
          <p>₹{p.price}</p>
          <button onClick={() => dispatch({ type: "add", product: p })}>Add to cart</button>
        </article>
      ))}
    </section>
  );
}
