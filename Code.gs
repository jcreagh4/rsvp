var SHEET_ID = '1uRcgo1NLdyANufZ5ttBywTGRaRw6uMt9xOCype0DVE4';
var TAB = 'Guests';

function doPost(e) {
  var p = (e && e.parameter) || {};
  var sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
  var guests = (p.guests || '').split(' & ').filter(function(g){ return g; });
  if (!guests.length) guests = [''];
  var now = new Date();
  guests.forEach(function(g) {
    sh.appendRow([
      g,                         // name
      '',                        // email
      '',                        // invited
      now,                       // replied
      p['attending_' + g] || '', // attending (per person)
      p.camping || '',           // camping (shared per invitation)
      p.fourwd || '',            // 4WD or lift (shared)
      p.dietary || '',           // dietary (shared)
      p.notes || ''              // notes
    ]);
  });
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, guests: guests.length }))
    .setMimeType(ContentService.MimeType.JSON);
}
