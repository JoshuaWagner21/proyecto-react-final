import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, getProducts } from "../../services/products";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  const load = () => {
    getProducts().then(setProducts);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar producto?")) return;
    await deleteProduct(id);
    load();
  };

  return (
    <div className="admin-products">
      <div className="admin-header">
        <h2>Productos</h2>
        <Link to="/admin/create" className="btn">
          + Crear nuevo
        </Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                <img src={p.image} width={60} />
              </td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.stock}</td>
              <td>{p.category}</td>
              <td>
                <Link to={`/admin/edit/${p.id}`} className="btn-small">
                  Editar
                </Link>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="btn-small danger"
                >
                  Borrar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}