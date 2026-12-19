// Spreadsheet apps execute cells that start with = + - @ (or tab/CR) as formulas. Enquiry data
// is submitted by anonymous visitors and later opened by admins in Excel/Sheets, so such
// values are neutralised with a leading apostrophe. Plain phone numbers like "+91 98765 43210"
// are left untouched because they contain only digits and phone punctuation (no formula can run).
const PHONE_LIKE = /^[+-]?[\d\s().-]+$/;

function neutraliseFormula(str) {
  if (/^[=@\t\r]/.test(str)) return `'${str}`;
  if (/^[+-]/.test(str) && !PHONE_LIKE.test(str)) return `'${str}`;
  return str;
}

function escapeCsv(val) {
  if (val === null || val === undefined) return '';
  const str = neutraliseFormula(String(val));
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(headers, rows) {
  const headerLine = headers.map((h) => escapeCsv(h.label)).join(',');
  const dataLines = rows.map((row) =>
    headers.map((h) => escapeCsv(row[h.key])).join(',')
  );
  return [headerLine, ...dataLines].join('\r\n');
}

module.exports = { toCsv, escapeCsv };
