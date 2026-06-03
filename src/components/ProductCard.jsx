function ProductCard({ product }) {
  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const alreadyExists = cart.find((item) => item.id === product.id);

    if (!alreadyExists) {
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Prodotto aggiunto al carrello!");
    } else {
      alert("Questo prodotto è già nel carrello.");
    }
  }

  return (
    <div className="col-md-4 mb-4">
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

          <p className="text-light">{product.description}</p>

          <p className="fw-bold text-info fs-5">€ {product.price}</p>

          <button className="btn btn-info text-white mt-auto" onClick={addToCart}>
            Aggiungi al carrello
          </button>

          <a href={product.pdfUrl} target="_blank" rel="noreferrer" className="btn btn-outline-info mt-2">
            Visualizza PDF
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
