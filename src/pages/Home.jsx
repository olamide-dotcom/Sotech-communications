import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiAward, FiShield, FiTruck, FiUsers } from "react-icons/fi";
import Hero from "../components/home/Hero";
import ProductGrid from "../components/product/ProductGrid";
import Section from "../components/ui/Section";
import { bestSellers, getProductsByCategory, latestArrivals, deals } from "../data/products";
import { categories } from "../constants/business";

const stats = [
  ["7k+", "Devices sold"],
  ["4.9/5", "Average rating"],
  ["24 hrs", "Fast dispatch"],
  ["12 mo", "Warranty options"],
];

export default function Home() {
  return (
    <>
      <Hero />
      <Section eyebrow="Shop by category" title="Built for every device upgrade">
        <div className="category-grid">
          {categories.map((category) => (
            <Link to={category.path} className="category-tile" key={category.name}>
              <img src={category.image} alt={category.name} loading="lazy" />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Customer favorites" title="Best Sellers" subtitle="Verified devices and accessories customers keep asking for.">
        <ProductGrid products={bestSellers} />
      </Section>
      <Section eyebrow="Fresh stock" title="Latest Arrivals">
        <ProductGrid products={latestArrivals.slice(0, 8)} />
      </Section>
      <Section eyebrow="Limited time" title="Flash Sale">
        <ProductGrid products={deals.slice(0, 8)} />
      </Section>
      <Section eyebrow="Apple collection" title="Popular iPhones">
        <ProductGrid products={getProductsByCategory("iPhones").slice(12, 20)} />
      </Section>
      <Section eyebrow="Samsung collection" title="Popular Samsung Devices">
        <ProductGrid products={getProductsByCategory("Samsung").slice(0, 8)} />
      </Section>
      <Section eyebrow="Laptop collection" title="MacBooks, HP, Dell, Lenovo, Asus and Acer">
        <ProductGrid products={getProductsByCategory("Laptops").slice(0, 8)} />
      </Section>
      <Section eyebrow="Why choose us" title="Premium service from selection to delivery">
        <div className="trust-grid">
          {[
            [FiShield, "100% Genuine Devices", "Every device is checked before listing."],
            [FiAward, "Warranty Available", "Flexible warranty options on selected products."],
            [FiTruck, "Fast Delivery", "Lagos dispatch and nationwide delivery support."],
            [FiUsers, "Excellent Support", "Human checkout and support through WhatsApp."],
          ].map(([Icon, title, text]) => (
            <motion.div className="trust-card" key={title} whileHover={{ y: -5 }}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Real feedback" title="Customer Reviews">
        <div className="review-grid">
          {["The iPhone was clean and the battery health was exactly as listed.", "Fast delivery to Abuja and they helped me pick the right MacBook.", "Checkout on WhatsApp made the order very easy."].map((review, index) => (
            <article className="review-card" key={review}>
              <span>★★★★★</span>
              <p>{review}</p>
              <strong>Customer {index + 1}</strong>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Brands" title="Premium brands in one place">
        <div className="brand-strip">
          {["Apple", "Samsung", "HP", "Dell", "Lenovo", "Asus", "Acer", "JBL"].map((brand) => <span key={brand}>{brand}</span>)}
        </div>
      </Section>
      <Section>
        <div className="stats-band">
          {stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </Section>
      <Section eyebrow="Gallery" title="Store highlights">
        <div className="instagram-grid">
          {categories.slice(0, 6).map((category) => <img src={category.image} alt={category.name} key={category.name} loading="lazy" />)}
        </div>
      </Section>
      <Section eyebrow="Find us" title="Visit or order from anywhere">
        <div className="map-panel">
          <div>
            <h3>Computer Village, Ikeja</h3>
            <p>Message us on WhatsApp to confirm availability, delivery timeline, and warranty options before pickup or dispatch.</p>
            <Link to="/contact" className="btn btn-dark">Contact Store</Link>
          </div>
          <iframe title="SO TECH COMMUNICATIONS map" loading="lazy" src="https://www.google.com/maps?q=Computer%20Village%20Ikeja%20Lagos&output=embed" />
        </div>
      </Section>
    </>
  );
}
