import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiMessageCircle } from "react-icons/fi";
import EmptyState from "../components/ui/EmptyState";
import Section from "../components/ui/Section";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatCurrency";
import { getWhatsAppUrl } from "../utils/whatsapp";

export default function Checkout() {
  const { cart, subtotal } = useStore();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    const url = getWhatsAppUrl(cart, data);
    toast.success("Opening WhatsApp checkout");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!cart.length) return <EmptyState title="No items to checkout" text="Add items to your cart before starting WhatsApp checkout." />;

  return (
    <Section eyebrow="Checkout" title="Complete details for WhatsApp order">
      <form className="checkout-layout" onSubmit={handleSubmit(onSubmit)}>
        <div className="checkout-form">
          <label>Customer Name<input {...register("name", { required: true })} />{errors.name && <span>Required</span>}</label>
          <label>Phone Number<input {...register("phone", { required: true })} />{errors.phone && <span>Required</span>}</label>
          <label>Delivery Address<textarea {...register("address", { required: true })} />{errors.address && <span>Required</span>}</label>
          <div className="filter-pair">
            <label>State<input {...register("state", { required: true })} />{errors.state && <span>Required</span>}</label>
            <label>City<input {...register("city", { required: true })} />{errors.city && <span>Required</span>}</label>
          </div>
          <label>Additional Notes<textarea {...register("notes")} /></label>
        </div>
        <aside className="summary-panel">
          <h2>Order Summary</h2>
          {cart.map((item) => (
            <p key={item.id}><span>{item.quantity} x {item.name}</span><strong>{formatCurrency(item.price * item.quantity)}</strong></p>
          ))}
          <p className="summary-total"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></p>
          <button className="btn btn-dark" type="submit"><FiMessageCircle /> Checkout on WhatsApp</button>
        </aside>
      </form>
    </Section>
  );
}
