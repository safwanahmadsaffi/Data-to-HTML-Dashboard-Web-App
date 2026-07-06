// File: Code.gs

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Sales Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getAllSales() {
  const tz = Session.getScriptTimeZone();
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('SALES');
  if (!sh) throw new Error('SALES sheet not found');

  const rng = sh.getDataRange();
  const values = rng.getValues();
  if (!values || values.length < 2) return { rows: [] };

  const header = values[0].map(String);
  // Expected columns:
  // A: DATE, B: NAME (ignored), C: SALES REP, D: SECTOR, E: AMOUNT
  const out = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    if (r[0] === '' && r[2] === '' && r[3] === '' && r[4] === '') continue;
    const date = r[0] instanceof Date ? r[0] : (r[0] ? new Date(r[0]) : null);
    const iso = date ? Utilities.formatDate(date, tz, 'yyyy-MM-dd') : '';
    if (!iso || !iso.startsWith('2025')) continue;
    const rep = String(r[2] ?? '').trim();
    const sector = String(r[3] ?? '').trim();
    const amount = Number(r[4] ?? 0) || 0;
    out.push({ date: iso, rep, sector, amount });
  }
  return { rows: out, tz };
}
