import { useState } from "react";

function Cart() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

  const total = cart.reduce((sum, product) => sum + Number(product.price), 0);

  function removeFromCart(id) {
    const updatedCart = cart.filter((product) => product.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }

  async function checkout() {
    if (!loggedUser) {
      alert("Devi effettuare il login prima di completare l'acquisto.");
      window.location.href = "/login";
      return;
    }

    const productIds = cart.map((product) => product.id);

    const order = {
      userId: loggedUser.id,
      productIds: productIds,
    };

    try {
      const response = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      if (!response.ok) {
        throw new Error("Errore checkout");
      }

      const purchased = JSON.parse(localStorage.getItem("purchasedProducts")) || [];
      const updatedPurchased = [...purchased, ...cart];

      localStorage.setItem("purchasedProducts", JSON.stringify(updatedPurchased));
      localStorage.removeItem("cart");

      setCart([]);
      alert("Ordine creato correttamente!");
      window.location.href = "/dashboard";
    } catch (error) {
      console.log(error);
      alert("Errore durante il checkout");
    }
  }

  return (
    <main className="container py-5">
      <h2 className="fw-bold mb-4">Carrello</h2>

      {!loggedUser && <div className="alert alert-warning">Per completare l'acquisto devi effettuare il login.</div>}

      {cart.length === 0 ? (
        <div className="alert alert-info">Il carrello è vuoto.</div>
      ) : (
        <>
          {cart.map((product) => (
            <div key={product.id} className="card mb-3 shadow-sm border-0">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="fw-bold">{product.name}</h5>
                  <p className="mb-0 text-secondary">€ {product.price}</p>
                </div>

                <button className="btn btn-danger" onClick={() => removeFromCart(product.id)}>
                  Rimuovi
                </button>
              </div>
            </div>
          ))}

          <div className="card p-4 border-0 shadow-sm">
            <h4>Totale: € {total.toFixed(2)}</h4>

            <button className="btn btn-info text-white mt-3" onClick={checkout}>
              Completa acquisto
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
