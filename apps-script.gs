// Google Apps Script – à coller dans script.google.com, lié à une feuille Google Sheets.
// Déployer : Déployer > Nouveau déploiement > Application web
//   Exécuter en tant que : moi / Accès : tout le monde. Copier l'URL dans SCRIPT_URL de index.html.
const COLS = ['date','prenom','nom','entreprise','fonction','accueil','besoin','argumentaire','additionnelle','objections','aisance','situations','attentes','clients'];

function doPost(e) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Réponses')
          || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Réponses');
  if (sh.getLastRow() === 0) sh.appendRow(COLS);
  const d = JSON.parse(e.postData.contents);
  sh.appendRow(COLS.map(c => d[c] === undefined ? '' : String(d[c]).slice(0, 2000)));
  return ContentService.createTextOutput('ok');
}
