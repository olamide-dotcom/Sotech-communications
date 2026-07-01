import ProductCard from "./ProductCard";
import EmptyState from "../ui/EmptyState";

export default function ProductGrid({ products }) {
  if (!products.length) return <EmptyState title="No matching products" text="Adjust the filters or search another device." />;

  return (
    <div className="product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
