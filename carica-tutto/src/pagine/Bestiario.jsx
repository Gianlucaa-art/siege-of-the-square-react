// Il Bestiario (nell'M1B: bestiario.html + js/bestiario.js)
// Qui si scelgono i nemici della battaglia (aggiungi), si regola il loro livello (modifica) e si tolgono (elimina)
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { caricaMostri } from "../dati/mostri.js";
import { leggiBattaglia, salvaBattaglia, leggiModoCasuale, salvaModoCasuale, MAX_MOSTRI_SCELTI } from "../dati/battaglia.js";
import CardMostro from "../componenti/CardMostro.jsx";
import SchedaMostro from "../componenti/SchedaMostro.jsx";
import PannelloBattaglia from "../componenti/PannelloBattaglia.jsx";

export default function Bestiario() {
  // ===== STATO: tutto ciò che, cambiando, deve ridisegnare la pagina =====
  const [mostri, setMostri] = useState([]);                       // schede arrivate dall'API
  const [caricamento, setCaricamento] = useState(true);           // le stiamo ancora aspettando?
  const [ricerca, setRicerca] = useState("");                     // testo nella casella di ricerca
  const [battaglia, setBattaglia] = useState(leggiBattaglia());   // nemici scelti, letti dal localStorage
  const [modoCasuale, setModoCasuale] = useState(leggiModoCasuale());
  const [mostroAperto, setMostroAperto] = useState(null);         // mostro della finestra aperta (null = chiusa)

  const naviga = useNavigate();   // per andare a un'altra pagina dal codice

  // All'apertura della pagina chiedo i mostri all'API (una sola volta)
  useEffect(() => {
    caricaMostri().then(schede => {
      setMostri(schede);
      setCaricamento(false);
    });
  }, []);

  // I mostri da mostrare: solo quelli il cui nome contiene il testo cercato.
  // A ogni lettera lo stato "ricerca" cambia e questa riga si ricalcola
  const trovati = mostri.filter(m => m.name.toLowerCase().includes(ricerca.toLowerCase()));

  // Il mostro è già nella battaglia?
  function eScelto(index) {
    return battaglia.some(m => m.index === index);
  }

  // Aggiorna l'elenco in due posti: nello stato (ridisegna) e nel localStorage (lo legge il gioco)
  function aggiornaBattaglia(nuova) {
    setBattaglia(nuova);
    salvaBattaglia(nuova);
  }

  // ===== AGGIUNGI =====
  function aggiungiNemico(index) {
    if (battaglia.length >= MAX_MOSTRI_SCELTI) {
      return;   // già il numero massimo di nemici: non aggiungo
    }
    // Nuovo elenco = quello vecchio + il nuovo nemico, a livello "normale"
    aggiornaBattaglia([...battaglia, { index: index, livello: "normale" }]);

    // Se scelgo un mostro a mano, la battaglia a sorpresa si spegne
    setModoCasuale(false);
    salvaModoCasuale(false);
  }

  // ===== MODIFICA =====
  function cambiaLivello(index, nuovoLivello) {
    // map crea un elenco nuovo: il nemico con quell'index riceve il nuovo livello, gli altri restano uguali
    const nuova = battaglia.map(m => {
      if (m.index === index) {
        return { index: m.index, livello: nuovoLivello };
      }
      return m;
    });
    aggiornaBattaglia(nuova);
  }

  // ===== ELIMINA =====
  function eliminaNemico(index) {
    // filter tiene tutti i nemici TRANNE quello con questo index
    aggiornaBattaglia(battaglia.filter(m => m.index !== index));
  }

  // Pulsante della finestra: aggiunge o toglie il mostro aperto
  function scegli(mostro) {
    if (eScelto(mostro.index)) {
      eliminaNemico(mostro.index);
    } else {
      aggiungiNemico(mostro.index);
    }
  }

  // Pulsante "Random foes": accende o spegne la battaglia a sorpresa
  function cambiaModoCasuale() {
    const acceso = !modoCasuale;
    setModoCasuale(acceso);
    salvaModoCasuale(acceso);
    aggiornaBattaglia([]);   // in entrambi i casi riparto senza nemici scelti
  }

  return (
    <main className="container my-5">
      <h1 className="mb-4">Bestiary</h1>

      {/* IL PANNELLO DELLA BATTAGLIA: nemici scelti, livello, elimina, "Random foes", "Fight" */}
      <PannelloBattaglia
        battaglia={battaglia}
        mostri={mostri}
        modoCasuale={modoCasuale}
        onCambiaLivello={cambiaLivello}
        onElimina={eliminaNemico}
        onCasuale={cambiaModoCasuale}
        onCombatti={() => naviga("/arena")}
      />

      {/* RICERCA: "value" + "onChange" = la casella mostra sempre lo stato, e ogni tasto lo aggiorna */}
      <div className="row mb-4">
        <div className="col-md-6 col-lg-5">
          <label htmlFor="ricerca" className="visually-hidden">Search a monster</label>
          <input type="search" className="form-control" id="ricerca" placeholder="Search a monster..."
                 value={ricerca} onChange={e => setRicerca(e.target.value)} />
        </div>
      </div>

      {/* CARD DEI MOSTRI: tre casi possibili */}
      <div id="cards" className="row">
        {caricamento && <p>Loading monsters...</p>}
        {!caricamento && trovati.length === 0 && <p>No monster found.</p>}
        {!caricamento && trovati.map(mostro => (
          <CardMostro key={mostro.index} mostro={mostro} scelto={eScelto(mostro.index)} onApri={setMostroAperto} />
        ))}
      </div>

      {/* FINESTRA DELLA SCHEDA: esiste solo se c'è un mostro aperto */}
      {mostroAperto !== null && (
        <SchedaMostro
          mostro={mostroAperto}
          scelto={eScelto(mostroAperto.index)}
          pieno={battaglia.length >= MAX_MOSTRI_SCELTI}
          onScegli={scegli}
          onChiudi={() => setMostroAperto(null)}
        />
      )}
    </main>
  );
}
