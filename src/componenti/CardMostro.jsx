// La card di un mostro nel Bestiario (nell'M1B: la funzione creaCard che restituiva una stringa HTML)
import { spriteDelMostro } from "../dati/mostri.js";

// Props: mostro = la scheda dall'API · scelto = true se è nella battaglia · onApri = cosa fare al clic
export default function CardMostro({ mostro, scelto, onApri }) {
  const sprite = spriteDelMostro(mostro.index);

  // Se il mostro è scelto, la card riceve anche la classe "scelta" (bordo e etichetta "Chosen")
  let classi = "card h-100 text-center";
  if (scelto) {
    classi += " scelta";
  }

  return (
    <div className="col-6 col-md-4 col-lg-3 mb-3">
      <div className={classi} onClick={() => onApri(mostro)}>
        <div className="card-immagini">
          <img src={"https://www.dnd5eapi.co" + mostro.image} alt={mostro.name} className="immagine-dnd" />
          <div className="icona-arena">
            <img src={"assets/anteprime/" + sprite + ".png"} alt={mostro.name + " in the Arena"} />
            <span>Arena</span>
          </div>
        </div>
        <div className="card-body">
          <h5 className="card-title">{mostro.name}</h5>
          <p className="card-text">Difficulty {mostro.challenge_rating}</p>
        </div>
      </div>
    </div>
  );
}
