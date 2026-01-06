import { Link } from "react-router-dom";
import "./styles.css"; // styles.css is in the same folder (components)

export default function Master() {
  return (
    <header>
      <nav className="navbar">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
