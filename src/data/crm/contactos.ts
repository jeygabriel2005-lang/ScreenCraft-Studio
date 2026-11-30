import type { Contacto, EtapaPipeline } from "../../types/crm";

export const ETAPAS: EtapaPipeline[] = ["Prospecto", "Contactado", "Visita", "Negociación", "Cerrado"];

export const contactosIniciales: Contacto[] = [
  { id: "K-001", nombre: "Mariana Fuentes Ortega", correo: "mariana.fuentes@ejemplo.mx", telefono: "782 555 0142", interes: "Residencia frente al mar", origen: "Referido", etapa: "Negociación", valorEstimado: 8_500_000, ultimoContacto: "2026-11-24" },
  { id: "K-002", nombre: "Grupo Náutico del Golfo", correo: "contacto@gruponautico.mx", telefono: "782 555 0188", interes: "Amarres y marina", origen: "Sitio web", etapa: "Cerrado", valorEstimado: 2_300_000, ultimoContacto: "2026-11-18" },
  { id: "K-003", nombre: "Ricardo Salinas Vega", correo: "r.salinas@ejemplo.mx", telefono: "55 5550 0127", interes: "Terreno corredor portuario", origen: "Evento", etapa: "Negociación", valorEstimado: 6_900_000, ultimoContacto: "2026-11-26" },
  { id: "K-004", nombre: "Inmobiliaria Barra Norte", correo: "ventas@barranorte.mx", telefono: "229 555 0173", interes: "Local comercial", origen: "Sitio web", etapa: "Visita", valorEstimado: 3_100_000, ultimoContacto: "2026-11-22" },
  { id: "K-005", nombre: "Elena Cárdenas Ruiz", correo: "elena.cardenas@ejemplo.mx", telefono: "222 555 0165", interes: "Penthouse", origen: "Referido", etapa: "Cerrado", valorEstimado: 15_800_000, ultimoContacto: "2026-10-02" },
  { id: "K-006", nombre: "Fernando Aguilar Mora", correo: "f.aguilar@ejemplo.mx", telefono: "55 5550 0190", interes: "Residencia Isla del Idilio", origen: "Redes sociales", etapa: "Visita", valorEstimado: 12_400_000, ultimoContacto: "2026-11-25" },
  { id: "K-007", nombre: "Constructora Costa Azul", correo: "compras@costaazul.mx", telefono: "228 555 0112", interes: "Terreno costero", origen: "Evento", etapa: "Contactado", valorEstimado: 5_600_000, ultimoContacto: "2026-11-20" },
  { id: "K-008", nombre: "Lucía Hernández Prado", correo: "lucia.hp@ejemplo.mx", telefono: "782 555 0134", interes: "Amarre 45 pies", origen: "Sitio web", etapa: "Contactado", valorEstimado: 1_800_000, ultimoContacto: "2026-11-27" },
  { id: "K-009", nombre: "Alejandro Domínguez", correo: "a.dominguez@ejemplo.mx", telefono: "55 5550 0156", interes: "Local en el malecón", origen: "Redes sociales", etapa: "Prospecto", valorEstimado: 2_300_000, ultimoContacto: "2026-11-28" },
  { id: "K-010", nombre: "Corporativo Huasteca", correo: "inversiones@huasteca.mx", telefono: "833 555 0121", interes: "Terrenos industriales", origen: "Referido", etapa: "Prospecto", valorEstimado: 9_200_000, ultimoContacto: "2026-11-21" },
  { id: "K-011", nombre: "Patricia Lara Montiel", correo: "p.lara@ejemplo.mx", telefono: "229 555 0148", interes: "Casa frente al río", origen: "Sitio web", etapa: "Prospecto", valorEstimado: 7_400_000, ultimoContacto: "2026-11-29" },
  { id: "K-012", nombre: "Operadora Portuaria del Norte", correo: "dir@opnorte.mx", telefono: "782 555 0199", interes: "Terreno zona portuaria", origen: "Evento", etapa: "Negociación", valorEstimado: 6_100_000, ultimoContacto: "2026-11-23" },
];
