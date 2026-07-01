import { products } from "../../data/products";

const unique = (key) => ["All", ...new Set(products.map((product) => product[key]))];
const sortOptions = ["Newest", "Price Low-High", "Price High-Low", "Most Popular", "Highest Rated"];

export default function Filters({ filters, setFilters }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <aside className="filters" aria-label="Product filters">
      <label>
        Search
        <input value={filters.query} onChange={(event) => update("query", event.target.value)} placeholder="iPhone 15, Samsung..." />
      </label>
      {["brand", "storage", "ram", "color", "condition"].map((key) => (
        <label key={key}>
          {key}
          <select value={filters[key]} onChange={(event) => update(key, event.target.value)}>
            {unique(key).map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      ))}
      <label>
        Availability
        <select value={filters.availability} onChange={(event) => update("availability", event.target.value)}>
          {["All", "In Stock"].map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <div className="filter-pair">
        <label>Min Price<input value={filters.min} onChange={(event) => update("min", event.target.value)} inputMode="numeric" /></label>
        <label>Max Price<input value={filters.max} onChange={(event) => update("max", event.target.value)} inputMode="numeric" /></label>
      </div>
      <label>
        Sort
        <select value={filters.sort} onChange={(event) => update("sort", event.target.value)}>
          {sortOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
    </aside>
  );
}
