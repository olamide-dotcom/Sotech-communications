import { Link } from "react-router-dom";
import Section from "../components/ui/Section";

export default function NotFound() {
  return (
    <Section>
      <div className="not-found">
        <span>404</span>
        <h1>Page not found</h1>
        <p>The page you opened is unavailable or has moved.</p>
        <Link to="/shop" className="btn btn-dark">Shop Devices</Link>
      </div>
    </Section>
  );
}
