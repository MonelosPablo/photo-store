import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">📸 PhotoStore</h2>

      <div className="links">
        <Link to="/">Inicio</Link>

        <Link to="/category/naturaleza">
          Naturaleza
        </Link>

        <Link to="/category/urbano">
          Urbano
        </Link>

        <Link to="/category/retratos">
          Retratos
        </Link>

        <Link to="/cart">Carrito</Link>
      </div>
    </nav>
  );
};

export default Navbar;