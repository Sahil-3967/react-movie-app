import { Link } from 'react-router-dom';
import '../css/Navbar.css';
function Navbar() {
return (
    <nav className="Navbar">
    <div className="Navbar-brand">
        <Link to="/">Janvi Flix</Link>
    </div>
    <div className="Navbar-links">
        <Link to="/" className="Navbar-link">Home</Link>
        <Link to="/favorites" className="Navbar-link">Favorites</Link>
    </div>
    </nav>
);
}

export default Navbar;