import { useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiHeart, FiShoppingBag, FiZap } from "react-icons/fi";
import EmptyState from "../components/ui/EmptyState";
import ProductGrid from "../components/product/ProductGrid";
import Section from "../components/ui/Section";
import { getProductById, products } from "../data/products";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart, buyNow, addRecent, recent, toggleWishlist, wishlist } = useStore();

  useEffect(() => {
    if (product) addRecent(product);
  }, [product, addRecent]);

  const related = useMemo(() => products.filter((item) => item.category === product?.category && item.id !== product.id).slice(0, 4), [product]);

  if (!product) return <EmptyState title="Product not found" text="That product may have moved or sold out." />;

  return (
    <Section>
      <div className="breadcrumbs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.name}</span></div>
      <div className="product-detail">
        <div className="gallery">
          <img src={product.image} alt={product.name} />
          <div>{product.gallery.map((image) => <img key={image} src={image} alt="" loading="lazy" />)}</div>
        </div>
        <div className="detail-copy">
          <span className="discount-badge">{product.badge}</span>
          <h1>{product.name}</h1>
          <p>{product.brand} | {product.storage} | {product.color} | {product.condition}</p>
          <div className="price-row detail-price">
            <strong>{formatCurrency(product.price)}</strong>
            <del>{formatCurrency(product.oldPrice)}</del>
          </div>
          <p className="stock-pill">{product.stock} available | Rating {product.rating} from {product.reviews} reviews</p>
          <div className="detail-actions">
            <button className="btn btn-dark" onClick={() => addToCart(product)}><FiShoppingBag /> Add to Cart</button>
            <button
              className="btn btn-light"
              onClick={() => {
                buyNow(product);
                navigate("/checkout");
              }}
            >
              <FiZap /> Buy Now
            </button>
            <button className="icon-action" onClick={() => toggleWishlist(product.id)} aria-label="Wishlist" title="Wishlist"><FiHeart className={wishlist.includes(product.id) ? "active-icon" : ""} /></button>
          </div>
          <div className="spec-table">
            {Object.entries(product.specs).map(([key, value]) => <p key={key}><span>{key}</span><strong>{value}</strong></p>)}
          </div>
        </div>
      </div>
      <Section eyebrow="Features" title="What you get">
        <div className="feature-list">{product.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
      </Section>
      <Section eyebrow="Related" title="Related Products"><ProductGrid products={related} /></Section>
      {recent.length > 0 && <Section eyebrow="Recently viewed" title="Recently Viewed"><ProductGrid products={recent} /></Section>}
    </Section>
  );
}
