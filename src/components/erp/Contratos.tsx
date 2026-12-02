import { useState } from "react";
import { useErp } from "./ErpContext";
import {
  claseBadge,
  diasEntreISO,
  estatusContrato,
  formatoFecha,
  formatoMXN,
  HOY_DEMO,
  mesesContrato,
  type EstatusContrato,
} from "../../utils/formato";

const filtros: ("Todos" | EstatusContrato)[] = ["Todos", "Vigente", "Por vencer", "Vencido", "Por iniciar"];

export default function Contratos() {
  const { contratos, anunciantes, espacios } = useErp();
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>("Todos");

  const filas = contratos
    .map((c) => ({ c, estatus: estatusContrato(c.inicio, c.fin), dias: diasEntreISO(HOY_DEMO, c.fin) }))
    .sort((a, b) => a.c.fin.localeCompare(b.c.fin));
  const visibles = filas.filter((f) => filtro === "Todos" || f.estatus === filtro);

  const cuenta = (e: EstatusContrato) => filas.filter((f) => f.estatus === e).length;
  const vigentesMensual = filas
    .filter((f) => f.estatus === "Vigente" || f.estatus === "Por vencer")
    .reduce((s, f) => s + f.c.tarifaMensual, 0);

  const empresa = (id: string) => anunciantes.find((a) => a.id === id)?.empresa ?? id;
  const espacio = (id: string) => espacios.find((e) => e.id === id)?.nombre ?? id;

  const textoDias = (estatus: EstatusContrato, dias: number, inicio: string) => {
    if (estatus === "Por iniciar") return `Inicia en ${diasEntreISO(HOY_DEMO, inicio)} d`;
    if (estatus === "Vencido") return `Venció hace ${Math.abs(dias)} d`;
    return `${dias} d`;
  };

  return (
    <>
      <div className="erp-titulo">
        <h1>Contratos</h1>
        <p>Rentas de espacios con su vigencia. Datos de demostración al {formatoFecha(HOY_DEMO)}.</p>
      </div>

      <section className="erp-kpis" aria-label="Resumen de contratos">
        <article className="erp-card erp-kpi">
          <span className="erp-label">Vigentes</span>
          <strong>{cuenta("Vigente")}</strong>
        </article>
        <article className="erp-card erp-kpi">
          <span className="erp-label">Por vencer (30 días)</span>
          <strong>{cuenta("Por vencer")}</strong>
        </article>
        <article className="erp-card erp-kpi">
          <span className="erp-label">Vencidos</span>
          <strong className={cuenta("Vencido") > 0 ? "texto-peligro" : ""}>{cuenta("Vencido")}</strong>
        </article>
        <article className="erp-card erp-kpi">
          <span className="erp-label">Renta mensual activa</span>
          <strong>{formatoMXN(vigentesMensual)}</strong>
        </article>
      </section>

      <section className="erp-card" aria-label="Tabla de contratos">
        <div className="erp-chips" role="group" aria-label="Filtrar por estatus">
          {filtros.map((f) => (
            <button key={f} className={"erp-chip" + (filtro === f ? " activo" : "")} aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Campaña</th>
                <th>Anunciante</th>
                <th>Espacio</th>
                <th>Vigencia</th>
                <th className="num">Renta mensual</th>
                <th className="num">Total</th>
                <th>Estatus</th>
              </tr>
            </thead>
            <tbody>
              {visibles.map(({ c, estatus, dias }) => (
                <tr key={c.id}>
                  <td className="nw">{c.folio}</td>
                  <td>
                    <strong>{c.campana}</strong>
                  </td>
                  <td>{empresa(c.anuncianteId)}</td>
                  <td>{espacio(c.espacioId)}</td>
                  <td>
                    <span className="nw">{formatoFecha(c.inicio)}</span> – <span className="nw">{formatoFecha(c.fin)}</span>
                    <br />
                    <span className="erp-nota">{textoDias(estatus, dias, c.inicio)}</span>
                  </td>
                  <td className="num">{formatoMXN(c.tarifaMensual)}</td>
                  <td className="num">{formatoMXN(c.tarifaMensual * mesesContrato(c.inicio, c.fin))}</td>
                  <td>
                    <span className={`erp-badge ${claseBadge(estatus)}`}>{estatus}</span>
                  </td>
                </tr>
              ))}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={8} className="erp-vacio">
                    No hay contratos con este estatus.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
