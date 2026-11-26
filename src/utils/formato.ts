export const formatoMXN = (n: number): string =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);

export const formatoCompacto = (n: number): string =>
  new Intl.NumberFormat("es-MX", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);

export const formatoFecha = (iso: string): string => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
};

/** Genera el siguiente id con prefijo, ej. A-009 */
export const siguienteId = (prefijo: string, ids: string[]): string => {
  const max = ids.reduce((acc, id) => {
    const n = parseInt(id.split("-")[1] ?? "0", 10);
    return Number.isNaN(n) ? acc : Math.max(acc, n);
  }, 0);
  return `${prefijo}-${String(max + 1).padStart(3, "0")}`;
};

/** Descarga un CSV desde el navegador (compatible con Excel, con BOM UTF-8) */
export const descargarCSV = (nombre: string, filas: (string | number)[][]): void => {
  const escapar = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const contenido = filas.map((f) => f.map(escapar).join(",")).join("\n");
  const blob = new Blob(["﻿" + contenido], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  a.click();
  URL.revokeObjectURL(url);
};
