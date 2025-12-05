
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <h3>{product.name}</h3>

      {product.description && (
        <p className="description">{product.description}</p>
      )}

      <p className="price">${product.price}</p>

      <button
        className="btn-buy"
        onClick={() =>
          addToCart({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            description: product.description,
          })
        }
      >
        Comprar
      </button>

      <Link to={`/productos/${product.id}`} className="view-more">
        Ver más
      </Link>
    </div>
  );
}

