import type { Contrato } from "../../types/erp";

/** Contratos de renta de espacios. El estatus se calcula con las fechas (ver utils/formato.ts). */
export const contratosIniciales: Contrato[] = [
  { id: "K-001", folio: "CT-2026-014", anuncianteId: "C-001", espacioId: "E-001", campana: "Campaña fin de año", inicio: "2026-10-01", fin: "2027-03-31", tarifaMensual: 38000 },
  { id: "K-002", folio: "CT-2026-019", anuncianteId: "C-002", espacioId: "E-004", campana: "Temporada invernal", inicio: "2026-11-01", fin: "2026-12-20", tarifaMensual: 45000 },
  { id: "K-003", folio: "CT-2026-011", anuncianteId: "C-003", espacioId: "E-006", campana: "Blanqueamiento dental", inicio: "2026-09-01", fin: "2026-12-10", tarifaMensual: 4800 },
  { id: "K-004", folio: "CT-2026-008", anuncianteId: "C-004", espacioId: "E-008", campana: "Verano refrescante", inicio: "2026-07-01", fin: "2026-11-30", tarifaMensual: 7200 },
  { id: "K-005", folio: "CT-2027-001", anuncianteId: "C-005", espacioId: "E-003", campana: "Rebajas de enero", inicio: "2027-01-05", fin: "2027-06-30", tarifaMensual: 12500 },
  { id: "K-006", folio: "CT-2027-002", anuncianteId: "C-001", espacioId: "E-010", campana: "Lanzamiento modelo 2027", inicio: "2027-01-10", fin: "2027-04-10", tarifaMensual: 41000 },
];
