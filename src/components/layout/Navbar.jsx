import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  // ✔ Contador real del carrito
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
     <Link to="/">Home</Link>
     <Link to="/productos">Productos</Link>

      
     <Link to="/carrito">Carrito ({totalItems})</Link>


      {user?.role === "admin" && <Link to="/admin">Admin</Link>}

      {user ? (
        <button onClick={logout}>Cerrar sesión</button>
      ) : (
        <Link to="/login">Ingresar</Link>
      )}
    </nav>
  );
}
