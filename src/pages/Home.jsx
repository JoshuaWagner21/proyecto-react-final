import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container py-5">

      {/* HERO SECTION */}
      <div className="row align-items-center">
        
        {/* TEXTO */}
        <div className="col-lg-6 col-md-12 mb-4">
          <h1 className="display-4 fw-bold text-primary">
            Bienvenido a <span className="text-dark">Mi Tienda</span>
          </h1>

          <p className="lead mt-3">
            Encuentra los mejores productos al mejor precio.  
            Ahora con una experiencia totalmente optimizada para móviles.
          </p>

          <Link to="/products" className="btn btn-primary btn-lg mt-3">
            Ver Productos
          </Link>
        </div>

        {/* IMAGEN (RESPONSIVE) */}
        <div className="col-lg-6 col-md-12 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="Shopping"
            className="img-fluid"
            style={{ maxWidth: "350px" }}
          />
        </div>
      </div>

      {/* SECTION DESTACADOS */}
      <div className="mt-5">
        <h2 className="fw-bold text-center mb-4">¿Por qué elegirnos?</h2>

        <div className="row g-4">

          <div className="col-md-4 col-sm-12">
            <div className="card shadow h-100 text-center p-3">
              <div className="card-body">
                <h5 className="card-title fw-bold">🚀 Envíos Rápidos</h5>
                <p className="card-text">
                  Recibe tus productos en tiempo récord con nuestro servicio logístico.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-12">
            <div className="card shadow h-100 text-center p-3">
              <div className="card-body">
                <h5 className="card-title fw-bold">💳 Pagos Seguros</h5>
                <p className="card-text">
                  Tus compras están protegidas con tecnologías avanzadas de seguridad.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-12">
            <div className="card shadow h-100 text-center p-3">
              <div className="card-body">
                <h5 className="card-title fw-bold">⭐ Productos Premium</h5>
                <p className="card-text">
                  Solo ofrecemos productos seleccionados de la mejor calidad.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
