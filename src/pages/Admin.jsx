import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function Admin() {
  const { user } = useAuth();

  // Si no es admin, redirige
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={styles.page}>
      <h1>Panel de administración</h1>
      <p>Bienvenido, {user.email}</p>

      <div style={styles.card}>
        <h3>Gestión de productos</h3>
        <p>Aquí iría un CRUD de productos (si querés te lo creo).</p>
      </div>

      <div style={styles.card}>
        <h3>Gestión de usuarios</h3>
        <p>Puedes añadir, editar o borrar usuarios.</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
  },
  card: {
    padding: "20px",
    background: "#f9f9f9",
    borderRadius: "10px",
    marginTop: "15px",
  },
};
