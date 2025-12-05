import { useEffect, useState } from "react";
import { getProduct, updateProduct } from "../../services/products";
import { useParams, useNavigate } from "react-router-dom";

export default function AdminEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProduct(id, product);
    navigate("/admin");
  };

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="admin-form">
      <h2>Editar Producto</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          value={product.image}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          value={product.stock}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          value={product.category}
          onChange={handleChange}
        />

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
        />

        <button type="submit">Guardar cambios</button>
      </form>
    </div>
  );
}