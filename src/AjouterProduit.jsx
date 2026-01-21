import { useState } from "react";

const API_URL = "https://glutenfree-two.vercel.app/api/produits";

export default function AjouterProduit() {
  const [form, setForm] = useState({
    produitnom: "",
    description: "",
    prix: "",
    categorie: "",
    image: null, // <-- image
  });

  const handleChange = e => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const submit = e => {
    e.preventDefault();

    const data = new FormData();
    data.append("produitnom", form.produitnom);
    data.append("description", form.description);
    data.append("prix", form.prix);
    data.append("categorie", form.categorie);
    if (form.image) data.append("image", form.image);

    fetch(API_URL, {
      method: "POST",
      body: data, 
    })
      .then(async (res) => {
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "حدث خطأ أثناء إضافة المنتج");
        }
        return res.json();
      })
      .then((data) => {
        alert("Produit ajouté avec succès");
        setForm({ produitnom: "", description: "", prix: "", categorie: "", image: null });
      })
      .catch((err) => {
        alert("Erreur: " + err.message);
      });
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
        />
        <input
          className="form-control mb-2"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          name="prix"
          placeholder="Prix"
          value={form.prix}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          name="categorie"
          placeholder="Catégorie"
          value={form.categorie}
          onChange={handleChange}
        />
        <input type="file" className="form-control mb-2" name="image" onChange={handleChange} />
        <button className="btn btn-success mt-2">Ajouter</button>
      </form>
    </div>
  );
}
