export type ZonaId = "barra-norte" | "malecon" | "centro" | "puente" | "puerto" | "playa";

export interface Zona {
  id: ZonaId;
  nombre: string;
  /** posición dentro del mapa esquemático (viewBox 600 x 400) */
  x: number;
  y: number;
}

export type TipoVenta = "Espectacular" | "Valla" | "Pantalla LED" | "Mupi" | "Parabús" | "Transporte";

export interface Venta {
  id: string;
  fecha: string; // AAAA-MM-DD
  cliente: string;
  /** espacio publicitario contratado */
  espacio: string;
  tipo: TipoVenta;
  zona: ZonaId;
  vendedor: string;
  monto: number;
}

export type EtapaPipeline = "Prospecto" | "Contactado" | "Visita" | "Negociación" | "Cerrado";

export interface Contacto {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  interes: string;
  origen: string;
  etapa: EtapaPipeline;
  valorEstimado: number;
  ultimoContacto: string; // AAAA-MM-DD
}
