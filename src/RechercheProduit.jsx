import { useState } from "react";

const API_URL = "https://glutenfree-two.vercel.app/api/filter";

export default function RechercheProduit() {
  const [query, setQuery] = useState("");
  const [resultats, setResultats] = useState([]);

  const chercher = e => {
    e.preventDefault();
    fetch(`${API_URL}?p=${query}`)
      .then(res => res.json())
      .then(data => setResultats(data));
  };

  return (
    <div className="container mt-4">
      <h4>Recherche Produit</h4>

      <form className="input-group mb-3" onSubmit={chercher}>
        <input
          className="form-control"
          placeholder="Nom du produit"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button className="btn btn-primary">Chercher</button>
      </form>

      <ul className="list-group">
        {resultats.map(p => (
          <li
            className="list-group-item d-flex align-items-center justify-content-between"
            key={p.id}
          >
            <div className="d-flex align-items-center">
              {p.image && (
                <img
                  src={p.image}
                  alt={p.produitnom}
                  style={{ width: "60px", height: "60px", objectFit: "cover" }}
                  className="me-3 rounded"
                />
              )}
              <span>{p.produitnom}</span>
            </div>
            <span className="badge bg-info">{p.prix} DH</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
