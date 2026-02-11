export async function fetchSheetCsv(sheetId: string, sheetName: string) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(
    sheetName
  )}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return "";
  return res.text();
}

export function parseCsv(csv: string) {
  const rows: string[][] = [];
  let current: string[] = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i];
    const next = csv[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      current.push(value);
      value = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (value.length || current.length) {
        current.push(value);
        rows.push(current.map((cell) => cell.trim()));
        current = [];
        value = "";
      }
      continue;
    }

    value += char;
  }

  if (value.length || current.length) {
    current.push(value);
    rows.push(current.map((cell) => cell.trim()));
  }

  return rows.filter((row) => row.some((cell) => cell.length));
}

export function toObjects(rows: string[][]) {
  if (!rows.length) return [];
  const [header, ...rest] = rows;
  const keys = header.map((item) => item.trim());
  return rest.map((row) => {
    const entry: Record<string, string> = {};
    keys.forEach((key, index) => {
      entry[key] = row[index] ?? "";
    });
    return entry;
  });
}
