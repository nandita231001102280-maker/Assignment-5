import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";

const COUPONS = { SAVE10: 10, SAVE20: 20 }; // code: discount percent
const GST_RATE = 18;
const money = (n) => `₹${n.toFixed(2)}`;

export default function Cart() {
  const { cart, dispatch } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  const [message, setMessage] = useState("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = (subtotal * (COUPONS[applied] ?? 0)) / 100;
  const gst = ((subtotal - discount) * GST_RATE) / 100;
  const total = subtotal - discount + gst;

  function applyCoupon() {
    const entered = code.trim().toUpperCase();
    const valid = Object.hasOwn(COUPONS, entered);
    setApplied(valid ? entered : "");
    setMessage(valid ? `${entered} applied: ${COUPONS[entered]}% off` : "Invalid coupon code");
  }

  return (
    <section className="cart">
      <h2>Your cart</h2>
      {cart.length === 0 ? (
        <p>The cart is empty.</p>
      ) : (
        <>
          {cart.map((i) => (
            <div className="item" key={i.id}>
              <span>{i.name} ({money(i.price * i.qty)})</span>
              <span>
                <button aria-label={`Decrease ${i.name}`} onClick={() => dispatch({ type: "quantity", id: i.id, change: -1 })}>−</button>
                <b>{i.qty}</b>
                <button aria-label={`Increase ${i.name}`} onClick={() => dispatch({ type: "quantity", id: i.id, change: 1 })}>+</button>
                <button onClick={() => dispatch({ type: "remove", id: i.id })}>Remove</button>
              </span>
            </div>
          ))}
          <p>
            <input aria-label="Coupon code" placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} />{" "}
            <button onClick={applyCoupon}>Apply</button>
          </p>
          {message && <p role="status">{message}</p>}
          <p>Subtotal: {money(subtotal)}</p>
          <p>Discount: −{money(discount)}</p>
          <p>GST ({GST_RATE}%): {money(gst)}</p>
          <h3>Grand total: {money(total)}</h3>
        </>
      )}
    </section>
  );
}
