// Punto di partenza dell'app: React prende il <div id="root"> di index.html
// e ci disegna dentro il componente App (cioè tutto il sito)
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);
