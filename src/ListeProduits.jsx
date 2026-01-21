import { useEffect, useState } from "react";

const API_URL = "https://glutenfree-two.vercel.app/api/produits";

export default function ListeProduits() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setProduits(data));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Liste des Produits</h2>

      <div className="row">
        {produits.map(p => (
          <div className="col-md-4 mb-3" key={p.id}>
            <div className="card shadow h-100"> {/* h-100 pour prendre toute la hauteur de la colonne */}
              {p.image && (
                <img
                  src={p.image}
                  alt={p.produitnom}
                  className="card-img-top"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover"
                  }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.produitnom}</h5>
                <p className="card-text flex-grow-1">{p.description}</p> {/* flex-grow pour remplir l'espace */}
                <span className="badge bg-success">{p.prix} DH</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
