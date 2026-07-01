import { Link } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import EmptyState from "../components/ui/EmptyState";
import Section from "../components/ui/Section";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart } = useStore();

  if (!cart.length) return <EmptyState title="Your cart is empty" text="Add a device or accessory to begin checkout." />;

  return (
    <Section eyebrow="Shopping cart" title="Review your order">
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>{item.storage} | {item.color} | {item.condition}</p>
                <strong>{formatCurrency(item.price)}</strong>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><FiMinus /></button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><FiPlus /></button>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="Remove item"><FiTrash2 /></button>
            </article>
          ))}
        </div>
        <aside className="summary-panel">
          <h2>Order Summary</h2>
          <p><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></p>
          <p><span>Delivery</span><strong>Confirm on WhatsApp</strong></p>
          <label>Coupon<input placeholder="Promo code" /></label>
          <p className="notice">Availability, warranty, and delivery location are confirmed before dispatch.</p>
          <Link to="/shop" className="btn btn-light">Continue Shopping</Link>
          <Link to="/checkout" className="btn btn-dark">Proceed to WhatsApp Checkout</Link>
        </aside>
      </div>
    </Section>
  );
}
