import type { TipoVenta, Venta, ZonaId } from "../../types/crm";
import { diaSemana, diasEntre, sumarDias } from "../../utils/crm";

/** Periodo de los datos de ejemplo */
export const FECHA_INICIO = "2026-09-01";
export const FECHA_FIN = "2026-11-29";

export const tiposVenta: TipoVenta[] = ["Residencia", "Terreno", "Local", "Marina"];

/* Generador pseudoaleatorio con semilla fija: siempre produce las mismas ventas */
function mulberry32(semilla: number) {
  let a = semilla;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rnd = mulberry32(2026);
const elegir = <T,>(lista: T[]): T => lista[Math.floor(rnd() * lista.length)];

const clientes = [
  "Mariana Fuentes Ortega", "Grupo Náutico del Golfo", "Ricardo Salinas Vega", "Inmobiliaria Barra Norte",
  "Elena Cárdenas Ruiz", "Fernando Aguilar Mora", "Constructora Costa Azul", "Lucía Hernández Prado",
  "Alejandro Domínguez", "Corporativo Huasteca", "Patricia Lara Montiel", "Héctor Villanueva",
  "Sofía Barrientos", "Operadora Portuaria del Norte", "Daniela Cruz Esquivel", "Jorge Alberto Pineda",
];

const vendedores = ["Valeria Montes", "Carlos Ibarra", "Andrea Solís", "Miguel Treviño"];

const catalogo: Record<TipoVenta, { min: number; max: number; peso: number; nombres: string[] }> = {
  Residencia: {
    min: 4_200_000, max: 16_500_000, peso: 0.34,
    nombres: ["Residencia Barra Norte", "Penthouse Vista al Golfo", "Residencia Isla del Idilio", "Casa Frente al Río", "Villa Costera"],
  },
  Terreno: {
    min: 1_900_000, max: 7_800_000, peso: 0.26,
    nombres: ["Terreno Frente al Río", "Terreno Corredor Portuario", "Lote Residencial Norte", "Terreno Costero"],
  },
  Local: {
    min: 1_400_000, max: 4_200_000, peso: 0.22,
    nombres: ["Local Marina Malecón", "Local Comercial Centro", "Local Esquina Dársena"],
  },
  Marina: {
    min: 750_000, max: 2_600_000, peso: 0.18,
    nombres: ["Amarre Premium 45 pies", "Amarre 60 pies", "Amarre Estándar 35 pies"],
  },
};

const pesosZona: [ZonaId, number][] = [
  ["barra-norte", 0.27],
  ["malecon", 0.22],
  ["centro", 0.16],
  ["isla", 0.14],
  ["puerto", 0.12],
  ["playa", 0.09],
];

function zonaAleatoria(): ZonaId {
  let r = rnd();
  for (const [id, peso] of pesosZona) {
    r -= peso;
    if (r <= 0) return id;
  }
  return pesosZona[pesosZona.length - 1][0];
}

function tipoAleatorio(): TipoVenta {
  let r = rnd();
  for (const t of tiposVenta) {
    r -= catalogo[t].peso;
    if (r <= 0) return t;
  }
  return "Marina";
}

function generar(): Venta[] {
  const lista: Venta[] = [];
  const dias = diasEntre(FECHA_INICIO, FECHA_FIN);
  let n = 1;
  for (let i = 0; i <= dias; i++) {
    const fecha = sumarDias(FECHA_INICIO, i);
    const finDeSemana = [0, 6].includes(diaSemana(fecha));
    if (rnd() > (finDeSemana ? 0.4 : 0.78)) continue;
    const cuantas = 1 + (rnd() < 0.3 ? 1 : 0) + (rnd() < 0.08 ? 1 : 0);
    for (let k = 0; k < cuantas; k++) {
      const tipo = tipoAleatorio();
      const { min, max, nombres } = catalogo[tipo];
      const monto = Math.round((min + rnd() * (max - min)) / 10_000) * 10_000;
      lista.push({
        id: `V-${String(n++).padStart(3, "0")}`,
        fecha,
        cliente: elegir(clientes),
        activo: elegir(nombres),
        tipo,
        zona: zonaAleatoria(),
        vendedor: elegir(vendedores),
        monto,
      });
    }
  }
  return lista;
}

export const ventas: Venta[] = generar();
