import useFetch from "../hooks/useFetch";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const { data: products, loading } = useFetch(
    "https://692f930f778bbf9e006dd560.mockapi.io/products"
  );

  if (loading) return <p>Cargando productos...</p>;

  return (
    <div className="products">
      <h2>Productos</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
