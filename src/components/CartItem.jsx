import React from "react";
import formatPrice from "../utils/formatPrice";
import { useCart } from "../context/CartContext";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

export default function CartItem({ item }) {
  const { addToCart, decreaseQuantity, removeFromCart } = useCart();

  const handleIncrease = () => {
    addToCart(item);
  };

  const handleDecrease = () => {
    decreaseQuantity(item.id);
  };

  const handleRemove = () => {
    if (window.confirm(`¿Eliminar ${item.name} del carrito?`)) {
      removeFromCart(item.id);
    }
  };

  return (
    <div className="cart-item" role="group">
      <img src={item.image} alt={item.name} width={120} />

      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p>
          Precio: <strong>{formatPrice(Number(item.price))}</strong>
        </p>

        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
          {/* CONTROLES DE CANTIDAD */}
          <button
            onClick={handleDecrease}
            className="btn-small"
            aria-label={`Disminuir cantidad de ${item.name}`}
          >
            <FaMinus />
          </button>

          <span style={{ minWidth: 40, textAlign: "center" }}>
            {item.quantity}
          </span>

          <button
            onClick={handleIncrease}
            className="btn-small"
            aria-label={`Aumentar cantidad de ${item.name}`}
          >
            <FaPlus />
          </button>

          <p style={{ marginLeft: 12 }}>
            Subtotal:{" "}
            <strong>
              {formatPrice(Number(item.price) * Number(item.quantity))}
            </strong>
          </p>
        </div>
      </div>

      <button
        onClick={handleRemove}
        className="btn-small danger"
        aria-label={`Eliminar ${item.name}`}
        title="Eliminar"
      >
        <FaTrash />
      </button>
    </div>
  );
}