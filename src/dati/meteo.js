// Meteo reale di Aveiro dall'API Open-Meteo (dall'M1B: comune.js, senza cambiamenti di logica)

const METEO_URL = "https://api.open-meteo.com/v1/forecast?latitude=40.64&longitude=-8.65&current=temperature_2m,weather_code,wind_speed_10m,is_day,wind_direction_10m";

// Meteo di riserva, se l'API non risponde: giorno sereno, senza vento
const METEO_RISERVA = { temperatura: null, vento: 0, direzione: 270, notte: false, categoria: "sereno", descrizione: "Clear" };

// Dal codice meteo dell'API (standard WMO) a una categoria semplice
function categoriaMeteo(codice) {
  if (codice === 0) {
    return "sereno";
  }
  if (codice <= 3) {
    return "nuvoloso";
  }
  if (codice === 45 || codice === 48) {
    return "nebbia";
  }
  if ((codice >= 71 && codice <= 77) || codice === 85 || codice === 86) {
    return "neve";
  }
  if (codice >= 95) {
    return "temporale";
  }
  return "pioggia";   // tutti gli altri codici sono pioviggine, pioggia o rovesci
}

// Il nome della categoria da mostrare nella pagina
function descrizioneMeteo(categoria) {
  switch (categoria) {
    case "sereno":
      return "Clear";
    case "nuvoloso":
      return "Cloudy";
    case "nebbia":
      return "Fog";
    case "pioggia":
      return "Rain";
    case "neve":
      return "Snow";
    case "temporale":
      return "Thunderstorm";
    default:
      return "Unknown";
  }
}

// Chiede il meteo attuale e lo trasforma in un oggetto semplice (restituisce una Promise)
export function chiediMeteo() {
  return fetch(METEO_URL)
    .then(risposta => {
      // Se il server risponde con un errore, non leggo i dati: passo al catch (meteo di riserva)
      if (!risposta.ok) {
        throw new Error("Risposta non valida: " + risposta.status);
      }
      return risposta.json();
    })
    .then(data => {
      const attuale = data.current;
      const categoria = categoriaMeteo(attuale.weather_code);
      return {
        temperatura: Math.round(attuale.temperature_2m),
        vento: Math.round(attuale.wind_speed_10m),
        direzione: attuale.wind_direction_10m,
        notte: attuale.is_day === 0,
        categoria: categoria,
        descrizione: descrizioneMeteo(categoria)
      };
    })
    .catch(err => {
      console.log("Meteo non disponibile, uso quello di riserva", err);
      return METEO_RISERVA;
    });
}

// Il vento diventa uno spostamento laterale delle frecce (pixel al secondo). Sotto i 20 km/h non conta.
export function derivaDelVento(meteo) {
  if (meteo.vento < 20) {
    return 0;
  }
  const forza = meteo.vento * 2;   // es. 30 km/h → 60 pixel al secondo

  // La direzione indica DA DOVE arriva il vento (90 = da est, 270 = da ovest).
  // Se arriva da est spinge le frecce a sinistra: valore negativo
  if (meteo.direzione < 180) {
    return -forza;
  }
  return forza;   // arriva da ovest: spinge a destra
}
