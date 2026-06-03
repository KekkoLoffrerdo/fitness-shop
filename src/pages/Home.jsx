import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-dark text-white min-vh-100">
      <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
        <img
          src="/images/Logo.png"
          alt="Logo"
          style={{
            width: "180px",
            objectFit: "contain",
          }}
        />

        <div className="text-start">
          <h1 className="fw-bold mb-1">FL Personal Trainer</h1>

          <p className="text-secondary mb-0">Programmi personalizzati per ogni obiettivo</p>
        </div>
      </div>

      <div className="text-center mt-4">
        <Link to="/shop" className="btn btn-info text-white px-4 py-2">
          Vai allo Shop
        </Link>
      </div>
    </div>
  );
}

export default Home;
