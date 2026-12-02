import type { Contacto, EtapaPipeline } from "../../types/crm";

export const ETAPAS: EtapaPipeline[] = ["Prospecto", "Contactado", "Visita", "Negociación", "Cerrado"];

/** Prospectos y anunciantes. "Valor estimado" es el valor de la campaña que se espera cerrar. */
export const contactosIniciales: Contacto[] = [
  { id: "K-001", nombre: "Automotriz Huasteca", correo: "mariana.fuentes@ejemplo.mx", telefono: "782 555 0142", interes: "Espectacular en carretera", origen: "Referido", etapa: "Negociación", valorEstimado: 420_000, ultimoContacto: "2026-11-24" },
  { id: "K-002", nombre: "Hotel Casa del Río", correo: "reservas@casadelrio.example.mx", telefono: "782 555 0188", interes: "Pantalla LED en el malecón", origen: "Sitio web", etapa: "Cerrado", valorEstimado: 270_000, ultimoContacto: "2026-11-18" },
  { id: "K-003", nombre: "Farmacias del Puerto", correo: "marketing@farmaciaspuerto.example.mx", telefono: "55 5550 0127", interes: "Mupis en el centro", origen: "Evento", etapa: "Negociación", valorEstimado: 96_000, ultimoContacto: "2026-11-26" },
  { id: "K-004", nombre: "Universidad del Golfo", correo: "difusion@ugolfo.example.mx", telefono: "229 555 0173", interes: "Parabuses y vallas", origen: "Sitio web", etapa: "Visita", valorEstimado: 150_000, ultimoContacto: "2026-11-22" },
  { id: "K-005", nombre: "Supermercado El Ahorro", correo: "mercadotecnia@elahorro.example.mx", telefono: "222 555 0165", interes: "Espectacular de temporada", origen: "Referido", etapa: "Cerrado", valorEstimado: 380_000, ultimoContacto: "2026-10-02" },
  { id: "K-006", nombre: "Constructora Costa Azul", correo: "compras@costaazul.example.mx", telefono: "228 555 0112", interes: "Pantalla LED en el puente", origen: "Evento", etapa: "Visita", valorEstimado: 520_000, ultimoContacto: "2026-11-25" },
  { id: "K-007", nombre: "Restaurante El Muelle", correo: "gerencia@elmuelle.example.mx", telefono: "782 555 0134", interes: "Valla en boulevard costero", origen: "Redes sociales", etapa: "Contactado", valorEstimado: 66_000, ultimoContacto: "2026-11-27" },
  { id: "K-008", nombre: "Seguros Atlántico", correo: "agencia@segurosatlantico.example.mx", telefono: "782 555 0199", interes: "Espectacular libramiento sur", origen: "Sitio web", etapa: "Contactado", valorEstimado: 310_000, ultimoContacto: "2026-11-20" },
  { id: "K-009", nombre: "Gasolinera Ruta 180", correo: "admin@ruta180.example.mx", telefono: "55 5550 0156", interes: "Valla en acceso norte", origen: "Redes sociales", etapa: "Prospecto", valorEstimado: 85_000, ultimoContacto: "2026-11-28" },
  { id: "K-010", nombre: "Agencia de Viajes Costa Verde", correo: "ventas@costaverde.example.mx", telefono: "833 555 0121", interes: "Lancha turística rotulada", origen: "Referido", etapa: "Prospecto", valorEstimado: 72_000, ultimoContacto: "2026-11-21" },
  { id: "K-011", nombre: "Ferretería La Huasteca", correo: "contacto@ferrehuasteca.example.mx", telefono: "229 555 0148", interes: "Mupi plaza comercial", origen: "Sitio web", etapa: "Prospecto", valorEstimado: 36_000, ultimoContacto: "2026-11-29" },
  { id: "K-012", nombre: "Clínica Veterinaria Patitas", correo: "hola@patitas.example.mx", telefono: "782 555 0177", interes: "Parabús avenida Independencia", origen: "Redes sociales", etapa: "Negociación", valorEstimado: 48_000, ultimoContacto: "2026-11-23" },
];
