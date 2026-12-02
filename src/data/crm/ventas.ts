import type { TipoVenta, Venta, ZonaId } from "../../types/crm";
import { diaSemana, diasEntre, sumarDias } from "../../utils/crm";

/** Periodo de los datos de ejemplo */
export const FECHA_INICIO = "2026-09-01";
export const FECHA_FIN = "2026-11-29";

export const tiposVenta: TipoVenta[] = ["Espectacular", "Valla", "Pantalla LED", "Mupi", "Parabús", "Transporte"];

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

const anunciantes = [
  "Automotriz Huasteca", "Hotel Casa del Río", "Clínica Dental Sonrisa Norte", "Distribuidora Golfo Fresco",
  "Tienda La Barra", "Radio Costa 98.1", "Constructora Costa Azul", "Farmacias del Puerto",
  "Restaurante El Muelle", "Universidad del Golfo", "Gasolinera Ruta 180", "Ferretería La Huasteca",
  "Seguros Atlántico", "Clínica Veterinaria Patitas", "Supermercado El Ahorro", "Agencia de Viajes Costa Verde",
];

const vendedores = ["Valeria Montes", "Carlos Ibarra", "Andrea Solís", "Miguel Treviño"];

/** Cada venta es una campaña contratada: el monto es el total del contrato (varios meses de renta) */
const catalogo: Record<TipoVenta, { min: number; max: number; peso: number; nombres: string[] }> = {
  Espectacular: {
    min: 90_000, max: 420_000, peso: 0.28,
    nombres: ["Espectacular Carretera Federal", "Espectacular Entrada Norte", "Espectacular Libramiento Sur"],
  },
  "Pantalla LED": {
    min: 120_000, max: 520_000, peso: 0.24,
    nombres: ["Pantalla LED Malecón", "Pantalla LED Puente Tuxpan"],
  },
  Valla: {
    min: 30_000, max: 110_000, peso: 0.18,
    nombres: ["Valla Boulevard Costero", "Valla Acceso a Playa", "Valla Zona Portuaria"],
  },
  Mupi: {
    min: 12_000, max: 60_000, peso: 0.12,
    nombres: ["Mupi Parque Central", "Mupi Plaza Comercial", "Mupi Malecón"],
  },
  Parabús: {
    min: 20_000, max: 80_000, peso: 0.1,
    nombres: ["Parabús Avenida Independencia", "Parabús Centro Histórico"],
  },
  Transporte: {
    min: 25_000, max: 90_000, peso: 0.08,
    nombres: ["Lancha turística rotulada", "Unidad de transporte urbano"],
  },
};

const pesosZona: [ZonaId, number][] = [
  ["barra-norte", 0.22],
  ["malecon", 0.24],
  ["centro", 0.18],
  ["puente", 0.15],
  ["puerto", 0.11],
  ["playa", 0.1],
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
  return "Transporte";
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
      const monto = Math.round((min + rnd() * (max - min)) / 1_000) * 1_000;
      lista.push({
        id: `V-${String(n++).padStart(3, "0")}`,
        fecha,
        cliente: elegir(anunciantes),
        espacio: elegir(nombres),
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
