// La pagina Arena: mostra il gioco dell'M1B dentro un iframe
// Il gioco è scritto in JavaScript "puro" su canvas (public/gioco/). Invece di riscriverlo in React,
// lo carico così com'è in una pagina separata (public/arena-gioco.html) e la inserisco qui.
// Gioco e sito si "parlano" attraverso il localStorage: il gioco legge i nemici e i livelli scelti nel Bestiario.
import { useRef } from "react";

export default function Arena() {
  // useRef: un "riferimento" all'elemento <iframe> vero, per poterlo usare dal codice
  const cornice = useRef(null);

  // Quando il gioco ha finito di caricare, gli do il "focus":
  // così i tasti WASD arrivano subito al gioco, senza dover prima cliccare
  function quandoCaricato() {
    cornice.current.contentWindow.focus();
  }

  return (
    <iframe ref={cornice} src="arena-gioco.html" title="Arena: the game" className="cornice-arena"
            onLoad={quandoCaricato}></iframe>
  );
}
