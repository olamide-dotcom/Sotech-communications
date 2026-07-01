import { useMemo, useState } from "react";
import { deals, products } from "../data/products";

export const useFilteredProducts = ({ category, dealsOnly } = {}) => {
  const [filters, setFilters] = useState({
    brand: "All",
    storage: "All",
    ram: "All",
    color: "All",
    condition: "All",
    availability: "All",
    sort: "Newest",
    query: "",
    min: "",
    max: "",
  });

  const list = useMemo(() => {
    let result = dealsOnly ? deals : products;
    if (category) result = result.filter((product) => product.category === category);
    if (filters.query) {
      const query = filters.query.toLowerCase();
      result = result.filter((product) => [product.name, product.brand, product.color, product.storage].join(" ").toLowerCase().includes(query));
    }
    ["brand", "storage", "ram", "color", "condition"].forEach((key) => {
      if (filters[key] !== "All") result = result.filter((product) => product[key] === filters[key]);
    });
    if (filters.availability === "In Stock") result = result.filter((product) => product.stock > 0);
    if (filters.min) result = result.filter((product) => product.price >= Number(filters.min));
    if (filters.max) result = result.filter((product) => product.price <= Number(filters.max));
    if (filters.sort === "Price Low-High") result = [...result].sort((a, b) => a.price - b.price);
    if (filters.sort === "Price High-Low") result = [...result].sort((a, b) => b.price - a.price);
    if (filters.sort === "Most Popular") result = [...result].sort((a, b) => b.reviews - a.reviews);
    if (filters.sort === "Highest Rated") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [category, dealsOnly, filters]);

  return { list, filters, setFilters };
};
