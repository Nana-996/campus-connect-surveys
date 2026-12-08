// Neutralise spreadsheet formula injection: cells starting with = + - @ tab or CR
// are prefixed with a single quote so Excel/Sheets treat them as plain text.
export function neutralizeFormula(value: unknown): string {
  const s = value === null || value === undefined ? "" : String(value);
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}

/** Quote and neutralize every cell, including headers and demographics. */
export function toCsv(rows: Array<Array<unknown>>): string {
  return "\uFEFF" + rows.map((row) => row.map((value) => {
    const s = neutralizeFormula(value);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(",")).join("\r\n") + "\r\n";
}
