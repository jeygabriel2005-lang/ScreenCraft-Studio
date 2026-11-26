import type { Pago } from "../../types/erp";

export const pagosIniciales: Pago[] = [
  { id: "P-001", folio: "F-2026-001", clienteId: "C-002", activoId: "A-003", concepto: "Liquidación local marina", monto: 2300000, fecha: "2026-09-15", estatus: "Pagado" },
  { id: "P-002", folio: "F-2026-002", clienteId: "C-005", activoId: "A-008", concepto: "Liquidación penthouse", monto: 15800000, fecha: "2026-10-02", estatus: "Pagado" },
  { id: "P-003", folio: "F-2026-003", clienteId: "C-003", activoId: "A-006", concepto: "Apartado terreno (10%)", monto: 690000, fecha: "2026-10-20", estatus: "Pagado" },
  { id: "P-004", folio: "F-2026-004", clienteId: "C-001", activoId: "A-002", concepto: "Apartado terreno frente al río", monto: 420000, fecha: "2026-11-05", estatus: "Pendiente" },
  { id: "P-005", folio: "F-2026-005", clienteId: "C-003", activoId: "A-006", concepto: "Segundo pago terreno", monto: 1380000, fecha: "2026-11-30", estatus: "Pendiente" },
  { id: "P-006", folio: "F-2026-006", clienteId: "C-004", activoId: "A-007", concepto: "Apartado local comercial", monto: 310000, fecha: "2026-10-28", estatus: "Vencido" },
];
