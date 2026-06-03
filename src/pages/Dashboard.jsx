function Dashboard() {
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
  const purchasedProducts = JSON.parse(localStorage.getItem("purchasedProducts")) || [];

  function logout() {
    localStorage.removeItem("loggedUser");
    alert("Logout effettuato!");
    window.location.href = "/";
  }

  if (!loggedUser) {
    return (
      <main className="container py-5">
        <div className="alert alert-warning">Devi effettuare il login per accedere alla dashboard.</div>

        <a href="/login" className="btn btn-info text-white">
          Vai al login
        </a>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Area Utente</h2>
          <p className="text-secondary mb-0">Ciao {loggedUser.name}, qui trovi le tue schede acquistate.</p>
        </div>

        <button className="btn btn-outline-danger" onClick={logout}>
          Logout
        </button>
      </div>

      {purchasedProducts.length === 0 ? (
        <div className="alert alert-info">Non hai ancora acquistato nessuna scheda.</div>
      ) : (
        <div className="row">
          {purchasedProducts.map((product, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div
                className="card h-100 shadow"
                style={{
                  backgroundColor: "#2c2c2c",
                  color: "white",
                  border: "none",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={product.imageUrl}
                  className="card-img-top"
                  alt={product.name}
                  style={{
                    height: "240px",
                    objectFit: "contain",
                    backgroundColor: "#3a3a3a",
                    padding: "25px",
                  }}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold">{product.name}</h5>

                  <p className="text-light flex-grow-1">{product.description}</p>

                  <a href={product.pdfUrl} target="_blank" rel="noreferrer" className="btn btn-info text-white mt-auto">
                    Apri scheda PDF
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Dashboard;
