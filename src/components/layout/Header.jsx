import { useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiHeart, FiMenu, FiMoon, FiSearch, FiShoppingBag, FiSun, FiUser, FiX } from "react-icons/fi";
import { business, categories, navLinks } from "../../constants/business";
import { products } from "../../data/products";
import { useStore } from "../../context/StoreContext";

export default function Header() {
  const navigate = useNavigate();
  const { cartCount, wishlist, darkMode, toggleDarkMode, recentSearches, addSearch } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const suggestions = useMemo(() => {
    if (!query.trim()) return products.slice(0, 4);
    return products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
  }, [query]);

  const submitSearch = (event) => {
    event.preventDefault();
    if (query.trim()) addSearch(query.trim());
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="announcement">Warranty available on selected devices | Nationwide delivery | WhatsApp checkout</div>
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="brand">
          <span>SO</span>
          <strong>TECH</strong>
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path}>{link.label}</NavLink>
          ))}
          <div className="mega-trigger">
            <button>More</button>
            <div className="mega-menu">
              {categories.map((category) => (
                <Link key={category.name} to={category.path}>
                  <img src={category.image} alt="" loading="lazy" />
                  <span>{category.name}</span>
                </Link>
              ))}
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/faq">FAQ</Link>
            </div>
          </div>
        </div>
        <form className="search-box" onSubmit={submitSearch}>
          <FiSearch />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search devices" aria-label="Search devices" />
          {(query || recentSearches.length > 0) && (
            <div className="suggestions">
              {query ? suggestions.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} onClick={() => setQuery("")}>{product.name}</Link>
              )) : recentSearches.map((search) => <button key={search} type="button" onClick={() => setQuery(search)}>{search}</button>)}
            </div>
          )}
        </form>
        <div className="nav-icons">
          <button onClick={toggleDarkMode} aria-label="Toggle dark mode" title="Toggle dark mode">{darkMode ? <FiSun /> : <FiMoon />}</button>
          <button aria-label="Wishlist" title="Wishlist"><FiHeart /><span>{wishlist.length}</span></button>
          <Link to="/cart" aria-label="Cart" title="Cart"><FiShoppingBag /><span>{cartCount}</span></Link>
          <button aria-label="Profile" title="Profile"><FiUser /></button>
          <button className="mobile-toggle" onClick={() => setOpen(true)} aria-label="Open menu"><FiMenu /></button>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="close-menu" onClick={() => setOpen(false)} aria-label="Close menu"><FiX /></button>
        <strong>{business.name}</strong>
        {[...navLinks, { label: "About Us", path: "/about" }, { label: "Contact", path: "/contact" }].map((link) => (
          <Link key={link.path} to={link.path} onClick={() => setOpen(false)}>{link.label}</Link>
        ))}
      </div>
    </header>
  );
}
