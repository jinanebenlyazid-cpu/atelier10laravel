import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import ListeProduits from "./ListeProduits";
import RechercheProduit from "./RechercheProduit";
import AjouterProduit from "./AjouterProduit";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ListeProduits />} />
        <Route path="/recherche" element={<RechercheProduit />} />
        <Route path="/ajouter" element={<AjouterProduit />} />
      </Routes>
    </Router>
  );
}

export default App;
