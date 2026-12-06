// Il componente principale: navbar, la pagina giusta in base all'indirizzo, footer
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./componenti/Navbar.jsx";
import Footer from "./componenti/Footer.jsx";
import Home from "./pagine/Home.jsx";
import Bestiario from "./pagine/Bestiario.jsx";
import Arena from "./pagine/Arena.jsx";

export default function App() {
  return (
    // HashRouter: l'indirizzo della pagina sta dopo il "#", es. index.html#/bestiario.
    // Così il sito funziona anche su GitHub Pages, che non conosce le "route" di React.
    <HashRouter>
      <Navbar />

      {/* Routes mostra UNA sola Route: quella il cui path corrisponde all'indirizzo */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bestiario" element={<Bestiario />} />
        <Route path="/arena" element={<Arena />} />
      </Routes>

      <Footer />
    </HashRouter>
  );
}
