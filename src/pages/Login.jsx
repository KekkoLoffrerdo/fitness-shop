import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const url = isRegisterMode ? "http://localhost:8080/api/auth/register" : "http://localhost:8080/api/auth/login";

    const body = isRegisterMode ? { name, surname, email, password } : { email, password };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error("Errore autenticazione");
      }

      const user = await response.json();

      localStorage.setItem("loggedUser", JSON.stringify(user));

      alert(isRegisterMode ? "Registrazione completata!" : "Login effettuato!");

      window.location.href = "/dashboard";
    } catch (error) {
      console.log(error);
      alert("Email o password non validi");
    }
  }

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div
            className="card shadow border-0"
            style={{
              backgroundColor: "#2c2c2c",
              color: "white",
              borderRadius: "16px",
            }}
          >
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <img
                  src="/images/Logo.png"
                  alt="Logo"
                  style={{
                    height: "90px",
                    objectFit: "contain",
                    backgroundColor: "#3a3a3a",
                    padding: "10px",
                    borderRadius: "12px",
                  }}
                />

                <h2 className="fw-bold mt-3">{isRegisterMode ? "Registrati" : "Accedi"}</h2>

                <p className="text-light mb-0">{isRegisterMode ? "Crea il tuo account FitShop" : "Accedi alla tua area personale"}</p>
              </div>

              <form onSubmit={handleSubmit}>
                {isRegisterMode && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Nome</label>
                      <input type="text" className="form-control" value={name} onChange={(event) => setName(event.target.value)} required />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Cognome</label>
                      <input type="text" className="form-control" value={surname} onChange={(event) => setSurname(event.target.value)} required />
                    </div>
                  </>
                )}

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={email} onChange={(event) => setEmail(event.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" value={password} onChange={(event) => setPassword(event.target.value)} required />
                </div>

                <button className="btn btn-info text-white w-100">{isRegisterMode ? "Registrati" : "Accedi"}</button>
              </form>

              <div className="text-center mt-3">
                <button className="btn btn-link text-info text-decoration-none" onClick={() => setIsRegisterMode(!isRegisterMode)}>
                  {isRegisterMode ? "Hai già un account? Accedi" : "Non hai un account? Registrati"}
                </button>
              </div>

              <div className="text-center">
                <Link to="/shop" className="text-light small">
                  Torna allo shop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
