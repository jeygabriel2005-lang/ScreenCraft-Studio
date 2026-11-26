import { useState } from "react";
import { useErp } from "./ErpContext";
import { formatoMXN, formatoFecha } from "../../utils/formato";
import type { EstatusPago } from "../../types/erp";

const filtros: ("Todos" | EstatusPago)[] = ["Todos", "Pagado", "Pendiente", "Vencido"];

export default function Finanzas() {
  const { pagos, clientes, activos, marcarPagado } = useErp();
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>("Todos");

  const suma = (e: EstatusPago) => pagos.filter((p) => p.estatus === e).reduce((s, p) => s + p.monto, 0);
  const visibles = pagos.filter((p) => filtro === "Todos" || p.estatus === filtro);

  const cliente = (id: string) => clientes.find((c) => c.id === id)?.nombre ?? id;
  const activo = (id: string) => activos.find((a) => a.id === id)?.nombre ?? id;

  return (
    <>
      <div className="erp-titulo">
        <h1>Finanzas</h1>
        <p>Pagos, apartados y cobranza de las operaciones.</p>
      </div>

      <section className="erp-kpis tres" aria-label="Resumen de cobranza">
        <article className="erp-card erp-kpi">
          <span className="erp-label">Cobrado</span>
          <strong>{formatoMXN(suma("Pagado"))}</strong>
        </article>
        <article className="erp-card erp-kpi">
          <span className="erp-label">Pendiente</span>
          <strong>{formatoMXN(suma("Pendiente"))}</strong>
        </article>
        <article className="erp-card erp-kpi">
          <span className="erp-label">Vencido</span>
          <strong className="texto-peligro">{formatoMXN(suma("Vencido"))}</strong>
        </article>
      </section>

      <section className="erp-card" aria-label="Tabla de pagos">
        <div className="erp-chips" role="group" aria-label="Filtrar por estatus">
          {filtros.map((f) => (
            <button
              key={f}
              className={"erp-chip" + (filtro === f ? " activo" : "")}
              aria-pressed={filtro === f}
              onClick={() => setFiltro(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Concepto</th>
                <th>Cliente</th>
                <th>Activo</th>
                <th>Fecha</th>
                <th className="num">Monto</th>
                <th>Estatus</th>
                <th>
                  <span className="erp-sr">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((p) => (
                <tr key={p.id}>
                  <td>{p.folio}</td>
                  <td>
                    <strong>{p.concepto}</strong>
                  </td>
                  <td>{cliente(p.clienteId)}</td>
                  <td>{activo(p.activoId)}</td>
                  <td>{formatoFecha(p.fecha)}</td>
                  <td className="num">{formatoMXN(p.monto)}</td>
                  <td>
                    <span className={`erp-badge ${p.estatus.toLowerCase()}`}>{p.estatus}</span>
                  </td>
                  <td>
                    {p.estatus !== "Pagado" && (
                      <button
                        className="erp-btn chico"
                        onClick={() => marcarPagado(p.id)}
                        aria-label={`Marcar como pagado ${p.folio}`}
                      >
                        Marcar pagado
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={8} className="erp-vacio">
                    No hay pagos con este estatus.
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
