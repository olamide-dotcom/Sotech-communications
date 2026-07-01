import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

export default function EmptyState({ title = "Nothing here yet", text = "Try another search or explore the full shop.", action = "/shop" }) {
  return (
    <div className="empty-state">
      <FiSearch />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to={action} className="btn btn-dark">Continue Shopping</Link>
    </div>
  );
}
