// Tar emot feedback från 3D-guiderna och lägger en rad i fliken "Feedback".
// Klistras in under Tillägg > Apps Script i feedbackarket och publiceras som webbapp.
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var safe = function (v) {
    v = String(v == null ? '' : v).slice(0, 2000);
    return /^[=+\-@]/.test(v) ? "'" + v : v; // hindrar att text tolkas som formel
  };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActive().getSheetByName('Feedback').appendRow([
      new Date(),
      safe(d.name),
      Number(d.step) || 0,
      safe(d.stepTitle),
      safe(d.part),
      safe(d.art),
      safe(d.type),
      safe(d.text),
      'Ny',
      '',
      safe(d.cam),
      safe(d.device)
    ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
