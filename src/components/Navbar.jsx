import { Link } from "react-router-dom";

function Navbar() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-dark py-1">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src="/images/Logo.png" alt="Logo" style={{ height: "80px", objectFit: "contain" }} />
        </Link>

        <div>
          <Link className="btn btn-light me-2" to="/shop">
            Shop
          </Link>

          <Link className="btn btn-info text-white me-2" to="/cart">
            Carrello ({cart.length})
          </Link>

          <Link className="btn btn-outline-light me-2" to="/dashboard">
            Dashboard
          </Link>

          {loggedUser ? (
            <span className="text-white">Ciao, {loggedUser.name}</span>
          ) : (
            <Link className="btn btn-outline-light" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
