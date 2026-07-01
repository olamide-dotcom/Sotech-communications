import { useEffect, useState } from "react";
import { FiArrowUp, FiMessageCircle } from "react-icons/fi";
import { business } from "../../constants/business";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-actions">
      <a href={`https://wa.me/${business.whatsapp}`} aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="whatsapp-fab"><FiMessageCircle /></a>
      {visible && <button aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><FiArrowUp /></button>}
    </div>
  );
}
