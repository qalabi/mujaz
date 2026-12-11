const fs = require('fs');
const core = require('./core.js');

function run(file, label) {
  const text = fs.readFileSync(file, 'utf8');
  const rows = core.parseCSV(text);
  const m = core.buildReport(rows, {});
  console.log('=== ' + label + ' (' + rows.length + ' rows) ===');
  if (!m.ok) { console.log('FAILED', m.reason, m.mapping); return; }
  console.log('month', m.month, 'prev', m.prevMonth, 'mapping', JSON.stringify(m.mapping));
  console.log('income', m.totals.income, 'expense', m.totals.expense, 'net', m.totals.net, 'margin', m.totals.margin && m.totals.margin.toFixed(1), 'tx', m.totals.txCount);
  console.log('prev', JSON.stringify(m.prev));
  console.log('series', JSON.stringify(m.series));
  console.log('top expense', m.categories.expense.slice(0,5).map(c => c.name + ' ' + c.amount + ' ' + c.share.toFixed(1) + '% d=' + (c.delta==null?'-':c.delta.toFixed(1))).join(' | '));
  console.log('income cats', m.categories.income.map(c => c.name + ' ' + c.amount).join(' | '));
  console.log('unclassified', JSON.stringify(m.unclassified));
  console.log('notes', JSON.stringify(m.notes));
  console.log('quality', JSON.stringify(m.quality));
  // arithmetic self-check
  const sumExp = m.categories.expense.reduce((a,c)=>a+c.amount,0);
  const sumInc = m.categories.income.reduce((a,c)=>a+c.amount,0);
  console.log('CHECK cats==totals:', Math.abs(sumExp-m.totals.expense)<1e-9, Math.abs(sumInc-m.totals.income)<1e-9);
  console.log();
}
run('samples/example-school.csv', 'school AR');
run('samples/example-clinic.csv', 'clinic EN');

// unit probes
const cases = [
  ['1,234.50', 1234.5], ['1.234,50', 1234.5], ['(1,200)', -1200], ['-1 200', -1200],
  ['١٢٣٤٫٥٠', 1234.5], ['$2,500', 2500], ['0.500', 0.5], ['12.345', 12345], ['1,234', 1234],
  ['abc', null], ['', null], ['-', null], ['2 000 ر.س', 2000], ['1,234,567', 1234567]
];
console.log('--- parseAmount ---');
cases.forEach(([i, want]) => { const got = core.parseAmount(i); console.log(JSON.stringify(i), '->', got, (got === want ? 'ok' : 'MISMATCH want ' + want)); });

const dates = [
  ['2026-12-02', '2026-12'], ['02/12/2026', '2026-12'], ['12/02/2026', '2026-12'],
  ['2 ديسمبر 2026', '2026-12'], ['Dec 2026', '2026-12'], ['December 5, 2026', '2026-12'],
  ['5 Dec 2026', '2026-12'], [46023, '2025-12'], ['20261202', '2026-12'], ['2026-12', '2026-12'],
  ['nonsense', null], ['', null], ['2026-12-02T10:30:00', '2026-12']
];
console.log('--- parseDate ---');
dates.forEach(([i, want]) => { const d = core.parseDate(i); const got = d ? core.monthKey(d.y, d.m) : null; console.log(JSON.stringify(i), '->', got, (got === want ? 'ok' : 'MISMATCH want ' + want)); });
