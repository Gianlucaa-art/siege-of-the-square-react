// Un nemico scelto nel pannello "Your battle" (come Card.js nell'esercizio P04)
import { useState } from "react";
import { spriteDelMostro, trovaDanno } from "../dati/mostri.js";
import { LIVELLI } from "../dati/battaglia.js";

// Props:
//   nemico           = { index, livello }, es. { index: "goblin", livello: "elite" }
//   scheda           = i dati del mostro dall'API (undefined finché non arrivano)
//   onCambiaLivello  = funzione del padre da chiamare quando cambia il livello
//   onElimina        = funzione del padre da chiamare quando si preme la "×"
export default function NemicoScelto({ nemico, scheda, onCambiaLivello, onElimina }) {
  // STATO: il mouse è sopra questo nemico? (come negli esercizi P03 e P04)
  const [sopra, setSopra] = useState(false);

  const moltiplicatore = LIVELLI[nemico.livello].moltiplicatore;

  // Quando il mouse è sopra, il riquadro riceve anche la classe "evidenziato"
  let classi = "nemico-scelto";
  if (sopra) {
    classi += " evidenziato";
  }

  return (
    <div className={classi} onMouseEnter={() => setSopra(true)} onMouseLeave={() => setSopra(false)}>
      <img src={"assets/anteprime/" + spriteDelMostro(nemico.index) + ".png"} alt="" />

      <div className="info">
        {/* Nome e statistiche solo quando la scheda dell'API è arrivata */}
        {scheda !== undefined && (
          <>
            <h3>{scheda.name}</h3>
            {/* Le statistiche cambiano subito quando cambia il livello */}
            <p>HP {Math.round(scheda.hit_points * moltiplicatore)} · Attack {trovaDanno(scheda.actions)} ×{moltiplicatore}</p>
          </>
        )}

        {/* MODIFICA: il livello di sfida. Il nuovo valore va al padre (lifting state up) */}
        <label htmlFor={"livello-" + nemico.index} className="visually-hidden">Challenge level</label>
        <select id={"livello-" + nemico.index} className="form-select form-select-sm" value={nemico.livello}
                onChange={e => onCambiaLivello(nemico.index, e.target.value)}>
          <option value="normale">Normal</option>
          <option value="elite">Elite</option>
          <option value="boss">Boss</option>
        </select>
      </div>

      {/* ELIMINA: la "×" compare solo con il mouse sopra (come in P04).
          Al clic dico al padre QUALE nemico togliere (lifting state up) */}
      {sopra && (
        <button type="button" className="btn btn-outline-oro btn-elimina" aria-label="Remove from battle"
                onClick={() => onElimina(nemico.index)}>×</button>
      )}
    </div>
  );
}
