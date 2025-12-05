import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct } from "../services/products";
import formatPrice from "../utils/formatPrice";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="product-detail-info">
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <p>{formatPrice(product.price)}</p>
      <p>{product.description}</p>

      <button onClick={() => addToCart(product)}>
        Agregar al carrito
      </button>
    </div>
  );
}