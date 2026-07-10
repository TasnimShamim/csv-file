import Papa from "papaparse";

export function parseCsvBuffer(buffer: Buffer) {
  const csvText = buffer.toString("utf-8");

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors[0].message);
  }

  return parsed.data;
}