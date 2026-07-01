import Section from "../components/ui/Section";
import { business } from "../constants/business";

const content = {
  about: {
    title: "About SO TECH COMMUNICATIONS",
    text: "We help customers buy genuine phones, laptops, and accessories with clear product details, realistic pricing, warranty options, and human support through WhatsApp.",
    points: ["iPhone, Samsung, laptop, and accessory specialists", "Verified products before customer confirmation", "Nationwide delivery support", "Transparent condition and battery health information"],
  },
  contact: {
    title: "Contact",
    text: "Reach the store to confirm availability, request delivery, or ask about warranties.",
    points: [business.phone, business.email, business.location, business.hours],
  },
  faq: {
    title: "FAQ",
    text: "Quick answers for common shopping questions.",
    points: ["Do you offer warranty? Yes, warranty availability depends on the item.", "Can I pay online? Orders are confirmed through WhatsApp first.", "Do you deliver outside Lagos? Yes, delivery is available nationwide.", "Are prices fixed? Final availability and pricing are confirmed before checkout."],
  },
  warranty: {
    title: "Warranty Information",
    text: "Warranty availability depends on product category, condition, and current stock.",
    points: ["Brand new products may include manufacturer warranty", "UK used products receive store inspection", "Accessories have item-specific replacement windows", "Warranty terms are confirmed before dispatch"],
  },
  privacy: {
    title: "Privacy Policy",
    text: "Customer details entered during checkout are used only to prepare and confirm WhatsApp orders.",
    points: ["We collect order and delivery details", "We do not process card payments on the website", "We do not sell customer data", "Customers can request correction of order information"],
  },
  terms: {
    title: "Terms",
    text: "Product availability, prices, delivery timeline, and warranty terms are confirmed before order completion.",
    points: ["Images are representative of product categories", "Final condition is confirmed before payment", "Delivery fees depend on location", "Returns follow warranty and inspection terms"],
  },
};

export default function ContentPage({ type }) {
  const page = content[type] || content.about;

  return (
    <Section eyebrow="Information" title={page.title} subtitle={page.text}>
      <div className="content-panel">
        {page.points.map((point) => <p key={point}>{point}</p>)}
      </div>
    </Section>
  );
}
