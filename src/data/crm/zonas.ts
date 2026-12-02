import type { Zona } from "../../types/crm";

/** Zonas de Tuxpan con su posición en el mapa esquemático (600 x 400) */
export const zonas: Zona[] = [
  { id: "playa", nombre: "Playa Norte", x: 375, y: 62 },
  { id: "barra-norte", nombre: "Barra Norte", x: 440, y: 168 },
  { id: "malecon", nombre: "Malecón y Dársena", x: 275, y: 160 },
  { id: "centro", nombre: "Centro Histórico", x: 160, y: 215 },
  { id: "puente", nombre: "Puente y Libramiento", x: 385, y: 248 },
  { id: "puerto", nombre: "Zona Portuaria", x: 450, y: 330 },
];
