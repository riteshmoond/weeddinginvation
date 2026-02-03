import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>💖 Akshat & Poonam</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/photos">Photos</Link>
        <Link to="/rsvp" className="nav-btn">RSVP</Link>
      </div>
    </nav>
  );
}
