// Dati e funzioni sui mostri (dall'M1B: comune.js e bestiario.js)

// Indirizzo base dell'API D&D
export const API = "https://www.dnd5eapi.co/api/2014";

// I 9 mostri giocabili: ogni mostro dell'API D&D ha il suo sprite.
// index = nome del mostro nell'API · sprite = cartella in assets/enemies
export const MOSTRI_GIOCABILI = [
  { index: "goblin",        sprite: "goblin" },
  { index: "skeleton",      sprite: "skeleton" },
  { index: "violet-fungus", sprite: "mushroom" },
  { index: "guard",         sprite: "warrior" },
  { index: "cultist",       sprite: "wizard" },
  { index: "giant-bat",     sprite: "bat" },
  { index: "giant-rat",     sprite: "rat" },
  { index: "gray-ooze",     sprite: "slime" },
  { index: "mimic",         sprite: "mimic" }
];

// Dato il nome di un mostro dell'API, restituisce la cartella del suo sprite (o null)
export function spriteDelMostro(index) {
  const trovato = MOSTRI_GIOCABILI.find(m => m.index === index);
  if (trovato === undefined) {
    return null;   // non è nella tabella: non è giocabile
  }
  return trovato.sprite;
}

// Cerca il primo attacco del mostro che ha un danno, es. "1d6+2". Se non ne trova: "nessuno"
export function trovaDanno(azioni) {
  if (azioni === undefined) {
    return "nessuno";
  }
  for (let i = 0; i < azioni.length; i++) {
    const azione = azioni[i];
    if (azione.damage && azione.damage.length > 0 && azione.damage[0].damage_dice) {
      return azione.damage[0].damage_dice;
    }
  }
  return "nessuno";
}

// Chiede all'API la scheda di tutti i mostri giocabili.
// Restituisce una Promise che, quando è pronta, contiene l'elenco delle schede arrivate.
export function caricaMostri() {
  // Una richiesta per ogni mostro: partono tutte insieme
  const richieste = MOSTRI_GIOCABILI.map(m =>
    fetch(API + "/monsters/" + m.index)
      .then(risposta => {
        // Se il server risponde con un errore (es. 404), non leggo i dati: passo direttamente al catch
        if (!risposta.ok) {
          throw new Error("Risposta non valida: " + risposta.status);
        }
        return risposta.json();
      })
      .catch(err => {
        console.log("Mostro non disponibile:", m.index, err);
        return null;   // questo mostro manca, ma gli altri continuano
      })
  );

  // Promise.all aspetta che siano finite TUTTE (al posto del contatore "risposte" dell'M1B)
  return Promise.all(richieste).then(schede => schede.filter(s => s !== null));
}
