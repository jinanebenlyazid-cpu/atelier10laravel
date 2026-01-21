import { useState } from "react";
import axios from "axios";

const API_URL = "https://glutenfree-two.vercel.app/api/produits";

export default function AjouterProduit() {
  const [form, setForm] = useState({
    produitnom: "",
    description: "",
    prix: "",
    categorie: "",
    image: null,
  });

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("produitnom", form.produitnom);
    data.append("description", form.description);
    data.append("prix", form.prix);
    data.append("categorie", form.categorie);
    if (form.image) data.append("image", form.image);

    try {
      const response = await axios.post(API_URL, data, {
        headers: {
          "Accept": "application/json",
          // ❌ لا تضع Content-Type مع FormData
        },
      });

      alert("Produit ajouté avec succès ✅");

      setForm({
        produitnom: "",
        description: "",
        prix: "",
        categorie: "",
        image: null,
      });
    } catch (error) {
      // 🔥 معالجة جميع أخطاء Laravel بشكل آمن
      if (error.response) {
        console.error(error.response.data);

        if (error.response.data.message) {
          alert(error.response.data.message);
        } else if (error.response.data.errors) {
          const firstError = Object.values(error.response.data.errors)[0][0];
          alert(firstError);
        } else {
          alert("Erreur serveur");
        }
      } else {
        alert("Impossible de contacter le serveur");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h4>Ajouter un Produit</h4>

      <form className="card p-4 shadow" onSubmit={submit}>
        <input
          className="form-control mb-2"
          name="produitnom"
          placeholder="Nom"
          value={form.produitnom}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          name="prix"
          placeholder="Prix"
          type="number"
          value={form.prix}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          name="categorie"
          placeholder="Catégorie"
          value={form.categorie}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          className="form-control mb-2"
          name="image"
          onChange={handleChange}
        />

        <button className="btn btn-success mt-2">
          Ajouter
        </button>
      </form>
    </div>
  );
}
