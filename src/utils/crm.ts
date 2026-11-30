import type { TipoVenta, Venta, Zona, ZonaId } from "../types/crm";

/** Comisión de ejemplo que se paga al vendedor por cada venta cerrada */
export const COMISION = 0.03;

/* ---------- Fechas (todo en UTC para evitar errores de zona horaria) ---------- */

const aUTC = (iso: string): number => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

export const sumarDias = (iso: string, n: number): string =>
  new Date(aUTC(iso) + n * 86400000).toISOString().slice(0, 10);

export const diasEntre = (a: string, b: string): number =>
  Math.round((aUTC(b) - aUTC(a)) / 86400000);

export const listarDias = (desde: string, hasta: string): string[] => {
  const total = diasEntre(desde, hasta);
  const salida: string[] = [];
  for (let i = 0; i <= total; i++) salida.push(sumarDias(desde, i));
  return salida;
};

export const diaSemana = (iso: string): number => new Date(aUTC(iso)).getUTCDay();

const fmt = (iso: string, opciones: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat("es-MX", { ...opciones, timeZone: "UTC" }).format(new Date(aUTC(iso)));

/** "12 oct" */
export const fechaCorta = (iso: string): string =>
  fmt(iso, { day: "numeric", month: "short" }).replace(".", "");

/** "12 oct 2026" */
export const fechaMedia = (iso: string): string =>
  fmt(iso, { day: "numeric", month: "short", year: "numeric" }).replace(".", "");

/** "lunes, 12 de octubre de 2026" */
export const fechaLarga = (iso: string): string =>
  fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/* ---------- Cálculos ---------- */

export interface DiaResumen {
  fecha: string;
  total: number;
  ventas: Venta[];
}

export const enRango = (ventas: Venta[], desde: string, hasta: string): Venta[] =>
  ventas.filter((v) => v.fecha >= desde && v.fecha <= hasta);

export const sumar = (ventas: Venta[]): number => ventas.reduce((s, v) => s + v.monto, 0);

/** Un registro por cada día del rango (incluye los días sin ventas) */
export const porDia = (ventas: Venta[], desde: string, hasta: string): DiaResumen[] => {
  const mapa = new Map<string, Venta[]>();
  for (const v of enRango(ventas, desde, hasta)) {
    const lista = mapa.get(v.fecha) ?? [];
    lista.push(v);
    mapa.set(v.fecha, lista);
  }
  return listarDias(desde, hasta).map((fecha) => {
    const lista = mapa.get(fecha) ?? [];
    return { fecha, total: sumar(lista), ventas: lista };
  });
};

/** Variación porcentual; null si no hay base para comparar */
export const variacion = (actual: number, previo: number): number | null =>
  previo === 0 ? null : ((actual - previo) / previo) * 100;

export const formatoPorcentaje = (n: number): string =>
  `${n >= 0 ? "+" : "−"}${Math.abs(n).toFixed(1)} %`;

export interface DatoZona {
  zona: Zona;
  ventas: number;
  total: number;
}

export const porZona = (ventas: Venta[], zonas: Zona[]): DatoZona[] =>
  zonas.map((zona) => {
    const lista = ventas.filter((v) => v.zona === zona.id);
    return { zona, ventas: lista.length, total: sumar(lista) };
  });

export const porTipo = (ventas: Venta[], tipos: TipoVenta[]) =>
  tipos.map((tipo) => {
    const lista = ventas.filter((v) => v.tipo === tipo);
    return { tipo, ventas: lista.length, total: sumar(lista) };
  });

export const porVendedor = (ventas: Venta[]) => {
  const nombres = Array.from(new Set(ventas.map((v) => v.vendedor)));
  return nombres
    .map((vendedor) => {
      const lista = ventas.filter((v) => v.vendedor === vendedor);
      const total = sumar(lista);
      return { vendedor, ventas: lista.length, total, comision: total * COMISION };
    })
    .sort((a, b) => b.total - a.total);
};

export const nombreZona = (id: ZonaId, zonas: Zona[]): string =>
  zonas.find((z) => z.id === id)?.nombre ?? id;

/** Máximo "redondo" para el eje Y (4 intervalos limpios) */
export const maximoLimpio = (v: number): number => {
  if (v <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / exp;
  const pasos = [1, 2, 4, 6, 8, 10];
  const nf = pasos.find((p) => f <= p) ?? 10;
  return nf * exp;
};
