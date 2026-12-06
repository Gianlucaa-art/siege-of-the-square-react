// Il footer con i crediti, uguale in tutte le pagine
export default function Footer() {
  return (
    <footer className="footer-sito text-center py-3">
      <div>Siege of the Square</div>
      <ul className="crediti">
        <li>Monster and weapon data: <a href="https://www.dnd5eapi.co" target="_blank" rel="noopener">D&amp;D 5e API</a>{" "}
          (SRD 5.1 by Wizards of the Coast, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>)</li>
        <li>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0)</li>
        <li>Sprites by <a href="https://luizmelo.itch.io" target="_blank" rel="noopener">LuizMelo</a> (CC0)</li>
      </ul>
    </footer>
  );
}
