// La navbar, uguale in tutte le pagine (nell'M1B era copiata in ogni file HTML)
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-sito">
      <div className="container">
        <Link className="navbar-brand" to="/">Siege of the Square</Link>

        {/* Pulsante "hamburger" per schermi piccoli: lo fa funzionare il JavaScript di Bootstrap */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuPrincipale"
                aria-controls="menuPrincipale" aria-expanded="false" aria-label="Open the menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipale">
          <ul className="navbar-nav me-auto">
            {/* NavLink aggiunge da solo la classe "active" alla voce della pagina aperta.
                "end" sulla Home: è attiva solo su "/" esatto, non su ogni indirizzo */}
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/bestiario">Bestiary</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/arena">Arena</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
