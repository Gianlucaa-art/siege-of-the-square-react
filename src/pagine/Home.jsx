// La pagina iniziale (nell'M1B: index.html + js/home.js)
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { chiediMeteo, derivaDelVento } from "../dati/meteo.js";

// Crea l'elenco di cosa cambia nel gioco con questo meteo (uguale all'M1B)
function effettiNelGioco(meteo) {
  const effetti = [];

  if (meteo.notte) {
    effetti.push("It's night: the square is dark, aim carefully.");
  }

  switch (meteo.categoria) {
    case "pioggia":
      effetti.push("It's raining on the square.");
      break;
    case "temporale":
      effetti.push("Thunderstorm: heavy rain and lightning.");
      break;
    case "neve":
      effetti.push("It's snowing on the square.");
      break;
    case "nebbia":
      effetti.push("Fog: the enemies are hard to see.");
      break;
    case "nuvoloso":
      effetti.push("Overcast sky: the square looks greyer.");
      break;
  }

  if (derivaDelVento(meteo) !== 0) {
    effetti.push("Strong wind (" + meteo.vento + " km/h): your arrows drift sideways.");
  }

  if (effetti.length === 0) {
    effetti.push("Perfect conditions: no effect on the game.");
  }

  return effetti;
}

// Titolo del meteo, es. "16°C · Rain · Night"
function titoloMeteo(meteo) {
  let titolo = meteo.descrizione;
  if (meteo.temperatura !== null) {
    titolo = meteo.temperatura + "°C · " + titolo;
  }
  if (meteo.notte) {
    titolo = titolo + " · Night";
  }
  return titolo;
}

export default function Home() {
  // STATO: il meteo. All'inizio è null (non è ancora arrivato)
  const [meteo, setMeteo] = useState(null);

  // EFFETTO: chiedo il meteo all'API una sola volta, quando la pagina compare.
  // Le [] alla fine significano "non ripetere": senza, ripeterebbe la richiesta a ogni disegno
  useEffect(() => {
    chiediMeteo().then(dati => setMeteo(dati));   // setMeteo fa ridisegnare la pagina con i dati
  }, []);

  return (
    <>
      {/* SEZIONE GRANDE CON LA PIAZZA */}
      <header className="hero-piazza text-center">
        <h1 className="mb-4">Siege of the Square</h1>
        <p className="lead mb-5">Study the monsters and defend the square.</p>
        <Link className="btn btn-primary btn-lg" to="/arena">Enter the Arena</Link>
      </header>

      <main className="container my-5">

        {/* METEO DI OGGI */}
        <section className="meteo-piazza mb-5">
          <h2 className="mb-3">Today in Aveiro</h2>
          <div id="meteo-home">
            {/* Finché il meteo non c'è mostro "Loading", poi titolo ed effetti */}
            {meteo === null && <p>Loading the weather...</p>}
            {meteo !== null && (
              <>
                <h3>{titoloMeteo(meteo)}</h3>
                <ul>
                  {/* Un <li> per ogni effetto. "key" serve a React per distinguere gli elementi di una lista */}
                  {effettiNelGioco(meteo).map((effetto, i) => (
                    <li key={i}>{effetto}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        {/* DUE PASSI: come si gioca */}
        <section className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="passo">
              <h3>Prepare the battle</h3>
              <p>Explore the D&amp;D monsters in the Bestiary, choose up to 5 foes and set their challenge level.</p>
              <Link to="/bestiario">Open the Bestiary &raquo;</Link>
            </div>
          </div>
          <div className="col-md-6">
            <div className="passo">
              <h3>Fight</h3>
              <p>Face them in the square with your bow: defeat 15 to win.</p>
              <Link to="/arena">Enter the Arena &raquo;</Link>
            </div>
          </div>
        </section>

        {/* STORIA DELLA PIAZZA */}
        <section className="mb-5">
          <h2 className="mb-3">The story of the square</h2>
          <p>
            Long ago, the well square was the heart of the village: merchants, children and
            travellers met here every morning. Then, on a moonless night, skeletons, goblins and
            poisonous mushrooms climbed out of the well. Since then, only one archer has had the
            courage to defend the houses with the red roofs.
          </p>
        </section>

      </main>
    </>
  );
}
