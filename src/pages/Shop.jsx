import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import Filters from "../components/product/Filters";
import ProductGrid from "../components/product/ProductGrid";
import Section from "../components/ui/Section";
import { useFilteredProducts } from "../hooks/useFilteredProducts";

export default function Shop({ category, title = "Shop All Devices", dealsOnly = false }) {
  const [params] = useSearchParams();
  const { list, filters, setFilters } = useFilteredProducts({ category, dealsOnly });

  useEffect(() => {
    const search = params.get("search");
    if (search) setFilters((current) => ({ ...current, query: search }));
  }, [params, setFilters]);

  return (
    <Section eyebrow="Premium catalog" title={title} subtitle="Filter by brand, price, storage, RAM, color, condition, battery health, and availability.">
      <div className="shop-layout">
        <Filters filters={filters} setFilters={setFilters} />
        <div>
          <div className="shop-meta">
            <strong>{list.length} products</strong>
            <span>Newest, popular, highest-rated, and price sorting ready.</span>
          </div>
          <ProductGrid products={list} />
        </div>
      </div>
    </Section>
  );
}
