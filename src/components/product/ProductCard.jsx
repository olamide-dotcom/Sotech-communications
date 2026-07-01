import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingBag, FiEye, FiZap } from "react-icons/fi";
import { useStore } from "../../context/StoreContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, buyNow, toggleWishlist, wishlist } = useStore();
  const liked = wishlist.includes(product.id);

  return (
    <motion.article className="product-card" whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
      <Link to={`/product/${product.id}`} className="product-media" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="discount-badge">{product.badge}</span>
      </Link>
      <div className="product-actions">
        <button aria-label="Wishlist" title="Wishlist" onClick={() => toggleWishlist(product.id)} className={liked ? "active" : ""}><FiHeart /></button>
        <button aria-label="Quick view" title="Quick view" onClick={() => navigate(`/product/${product.id}`)}><FiEye /></button>
      </div>
      <div className="product-body">
        <div>
          <p className="muted">{product.brand}</p>
          <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
          <p className="spec-line">{product.storage} | {product.ram} | {product.condition}</p>
          <p className="spec-line">{product.color} | Battery: {product.batteryHealth}</p>
        </div>
        <div className="rating-row">
          <span>★ {product.rating}</span>
          <span>{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
        </div>
        <div className="price-row">
          <strong>{formatCurrency(product.price)}</strong>
          <del>{formatCurrency(product.oldPrice)}</del>
        </div>
        <div className="card-buttons">
          <button className="btn btn-light" onClick={() => addToCart(product)}><FiShoppingBag /> Add</button>
          <button
            className="btn btn-dark"
            onClick={() => {
              buyNow(product);
              navigate("/checkout");
            }}
          >
            <FiZap /> Buy
          </button>
        </div>
      </div>
    </motion.article>
  );
}
