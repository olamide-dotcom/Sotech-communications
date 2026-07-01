import { motion } from "framer-motion";

export default function Section({ eyebrow, title, subtitle, children, className = "" }) {
  return (
    <section className={`section ${className}`}>
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        {eyebrow && <span>{eyebrow}</span>}
        {title && <h2>{title}</h2>}
        {subtitle && <p>{subtitle}</p>}
      </motion.div>
      {children}
    </section>
  );
}
