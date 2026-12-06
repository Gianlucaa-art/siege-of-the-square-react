// I nemici scelti per l'Arena, salvati nel localStorage del browser.
// Ogni nemico è un oggetto { index, livello }, es. { index: "goblin", livello: "elite" }.
// Lo legge anche il gioco (public/gioco/comune.js): chiave e livelli devono restare uguali.

export const MAX_MOSTRI_SCELTI = 5;

// I livelli di sfida: il moltiplicatore aumenta punti vita e danno del mostro nell'Arena
export const LIVELLI = {
  normale: { nome: "Normal", moltiplicatore: 1 },
  elite:   { nome: "Elite",  moltiplicatore: 1.5 },
  boss:    { nome: "Boss",   moltiplicatore: 2 }
};

// Legge l'elenco, es. [{ index: "goblin", livello: "normale" }]
export function leggiBattaglia() {
  const testo = localStorage.getItem("nemiciScelti");
  if (testo === null) {
    return [];   // non c'è ancora niente: elenco vuoto
  }
  return JSON.parse(testo);   // da testo ad array
}

// Salva l'elenco
export function salvaBattaglia(elenco) {
  localStorage.setItem("nemiciScelti", JSON.stringify(elenco));   // da array a testo
}

// La "battaglia a sorpresa" (i mostri li sceglie a caso l'Arena) è accesa?
export function leggiModoCasuale() {
  return localStorage.getItem("battagliaCasuale") === "si";
}

// Accende (true) o spegne (false) la battaglia a sorpresa
export function salvaModoCasuale(acceso) {
  if (acceso) {
    localStorage.setItem("battagliaCasuale", "si");
  } else {
    localStorage.setItem("battagliaCasuale", "no");
  }
}
