import { useState } from "react";
import { createProduct } from "../../services/products";
import { useNavigate } from "react-router-dom";

export default function AdminCreate() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    stock: "",
    category: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name || !product.price) {
      alert("Nombre y precio son obligatorios");
      return;
    }

    await createProduct(product);
    navigate("/admin");
  };

  return (
    <div className="admin-form">
      <h2>Crear Producto</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          name="name"
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Precio"
          name="price"
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Imagen (URL)"
          name="image"
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Stock"
          name="stock"
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Categoría"
          name="category"
          onChange={handleChange}
        />

        <textarea
          placeholder="Descripción"
          name="description"
          onChange={handleChange}
        />

        <button type="submit">Crear producto</button>
      </form>
    </div>
  );
}