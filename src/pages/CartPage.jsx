import { useCart } from "../context/CartContext";
import formatPrice from "../utils/formatPrice";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) return <p>El carrito está vacío</p>;

  const total = cart.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h2>Carrito</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>Cantidad: {item.quantity}</p>
            <p>Subtotal: {formatPrice(item.price * item.quantity)}</p>
          </div>
          <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
        </div>
      ))}

      <h3>Total: {formatPrice(total)}</h3>
      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
}
