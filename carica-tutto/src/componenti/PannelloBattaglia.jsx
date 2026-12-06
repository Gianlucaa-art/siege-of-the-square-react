// Il pannello "Your battle" in cima al Bestiario: contatore, pulsanti e i nemici scelti (come Cards.js in P04)
import { MAX_MOSTRI_SCELTI } from "../dati/battaglia.js";
import NemicoScelto from "./NemicoScelto.jsx";

// Props:
//   battaglia        = i nemici scelti, es. [{ index: "goblin", livello: "elite" }]
//   mostri           = le schede arrivate dall'API (per nome, punti vita, attacco)
//   modoCasuale      = true se è accesa la battaglia a sorpresa
//   onCambiaLivello  = funzione del padre: (index, nuovoLivello)
//   onElimina        = funzione del padre: (index)
//   onCasuale        = funzione del padre: accende/spegne la battaglia a sorpresa
//   onCombatti       = funzione del padre: va all'Arena
export default function PannelloBattaglia({ battaglia, mostri, modoCasuale, onCambiaLivello, onElimina, onCasuale, onCombatti }) {

  // Testo del contatore
  let testoContatore = "Your battle: " + battaglia.length + " / " + MAX_MOSTRI_SCELTI;
  if (modoCasuale) {
    testoContatore = "Surprise battle: " + MAX_MOSTRI_SCELTI + " random foes";
  }

  // Il pulsante "Random foes" acceso riceve anche la classe "attivo" (sembra premuto)
  let classiRandom = "btn btn-outline-oro";
  if (modoCasuale) {
    classiRandom += " attivo";
  }

  // "Fight" è spento se non c'è la battaglia a sorpresa e non ho scelto nessun mostro
  const combattiSpento = !modoCasuale && battaglia.length === 0;

  return (
    <section className="pannello-battaglia mb-4">
      {/* Riga in alto: contatore e pulsanti */}
      <div className="pannello-testa">
        <span id="contatore-scelti">{testoContatore}</span>
        <div className="azioni-selezione">
          <button id="btn-random" type="button" className={classiRandom} onClick={onCasuale}>Random foes</button>
          <button type="button" className="btn btn-primary" disabled={combattiSpento} onClick={onCombatti}>Fight</button>
        </div>
      </div>

      {/* Nessun nemico scelto (e niente battaglia a sorpresa): spiego cosa fare */}
      {battaglia.length === 0 && !modoCasuale && (
        <p className="mt-3 mb-0">Open a monster card and press "Add to battle" (up to {MAX_MOSTRI_SCELTI}).</p>
      )}

      {/* I nemici scelti: un componente NemicoScelto per ciascuno */}
      {battaglia.length > 0 && (
        <div className="nemici-scelti">
          {battaglia.map(nemico => (
            <NemicoScelto
              key={nemico.index}
              nemico={nemico}
              scheda={mostri.find(m => m.index === nemico.index)}
              onCambiaLivello={onCambiaLivello}
              onElimina={onElimina}
            />
          ))}
        </div>
      )}
    </section>
  );
}
