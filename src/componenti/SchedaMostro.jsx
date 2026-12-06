// La finestra con la scheda di un mostro (nell'M1B: il modale di Bootstrap + creaScheda)
// Qui la finestra è aperta o chiusa da React: esiste solo quando c'è un mostro da mostrare.
import { spriteDelMostro, trovaDanno } from "../dati/mostri.js";
import { MAX_MOSTRI_SCELTI } from "../dati/battaglia.js";

// Props: mostro · scelto (è già nella battaglia?) · pieno (c'è già il numero massimo di mostri?)
//        onScegli (aggiungi/togli) · onChiudi
export default function SchedaMostro({ mostro, scelto, pieno, onScegli, onChiudi }) {
  const sprite = spriteDelMostro(mostro.index);

  // Il valore interno "nessuno" non lo mostro al giocatore: scrivo un trattino
  let attacco = trovaDanno(mostro.actions);
  if (attacco === "nessuno") {
    attacco = "—";
  }

  // Testo e stato del pulsante, come aggiornaBottoneScelta nell'M1B
  let testoBottone = "Add to battle";
  let spento = false;
  if (scelto) {
    testoBottone = "Remove from battle";
  } else if (pieno) {
    testoBottone = "You already have " + MAX_MOSTRI_SCELTI + " foes";
    spento = true;
  }

  return (
    <>
      {/* Clic fuori dalla finestra = chiudi */}
      <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true"
           aria-labelledby="modaleMostroTitolo" onClick={onChiudi}>
        {/* stopPropagation: il clic DENTRO la finestra non arriva allo sfondo, quindi non la chiude */}
        <div className="modal-dialog modal-dialog-centered" onClick={e => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="modaleMostroTitolo">{mostro.name}</h5>
              <button type="button" className="btn-close" aria-label="Close" onClick={onChiudi}></button>
            </div>

            <div className="modal-body">
              <div className="row align-items-end text-center mb-3">
                {/* L'illustrazione D&D c'è solo per alcuni mostri: la mostro solo se esiste */}
                {mostro.image && (
                  <div className="col-6">
                    <img src={"https://www.dnd5eapi.co" + mostro.image} alt={mostro.name} className="img-fluid" />
                    <p className="small mt-2">D&amp;D illustration</p>
                  </div>
                )}
                <div className="col-6">
                  <img src={"assets/anteprime/" + sprite + ".png"} alt={mostro.name + " in pixel art"} className="anteprima-pixel" />
                  <p className="small mt-2">In the Arena</p>
                </div>
              </div>

              <p><b>Type:</b> {mostro.type}</p>
              <p><b>Difficulty:</b> {mostro.challenge_rating}</p>
              <p><b>Hit points:</b> {mostro.hit_points}</p>
              <p><b>Armor:</b> {mostro.armor_class[0].value}</p>
              <p><b>Speed:</b> {mostro.speed.walk}</p>
              <p><b>Attack:</b> {attacco}</p>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline-oro" onClick={onChiudi}>Close</button>
              <button type="button" className="btn btn-primary" disabled={spento} onClick={() => onScegli(mostro)}>
                {testoBottone}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lo sfondo scuro dietro la finestra */}
      <div className="modal-backdrop show"></div>
    </>
  );
}
