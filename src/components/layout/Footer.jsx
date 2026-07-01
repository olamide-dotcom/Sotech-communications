import { Link } from "react-router-dom";
import { FiInstagram, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { business, navLinks } from "../../constants/business";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand footer-brand"><span>SO</span><strong>TECH</strong></Link>
          <p>Premium Nigerian phone, laptop, and gadget store focused on genuine devices, clear support, and fast WhatsApp ordering.</p>
          <div className="socials">
            <FiInstagram /><FiSend /><FiPhone />
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          {navLinks.map((link) => <Link key={link.path} to={link.path}>{link.label}</Link>)}
          <Link to="/warranty">Warranty Information</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <p><FiMapPin /> {business.location}</p>
          <p><FiPhone /> {business.phone}</p>
          <p><FiMail /> {business.email}</p>
          <p>{business.hours}</p>
          <form className="newsletter">
            <input placeholder="Email address" aria-label="Email address" />
            <button className="btn btn-light" type="button">Join</button>
          </form>
        </div>
      </div>
    </footer>
  );
}
