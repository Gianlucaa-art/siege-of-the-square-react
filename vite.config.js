// Configurazione di Vite, lo strumento che avvia il sito in sviluppo e lo "impacchetta" per la pubblicazione
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],   // fa capire a Vite i file .jsx di React
  base: "./",          // percorsi relativi: il sito funziona anche dentro una sottocartella (GitHub Pages)
  build: {
    outDir: "docs"      // il sito pronto va nella cartella "docs": GitHub Pages lo pubblica da lì
  }
});
