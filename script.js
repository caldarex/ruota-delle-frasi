// Test: se questo file viene caricato, compare subito un alert
alert("✅ script.js caricato correttamente!");

// Piccolo log in console per ulteriore conferma
console.log("script.js è stato eseguito.");

// Esempio di codice base per verificare interazione con la pagina
document.addEventListener("DOMContentLoaded", () => {
  const el = id => document.getElementById(id);

  // Se esiste il bottone "startGame", aggiungo un evento di prova
  const startBtn = el("startGame");
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      alert("Hai cliccato su Inizia partita!");
    });
  }
});
