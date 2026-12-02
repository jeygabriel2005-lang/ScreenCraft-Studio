import { useMemo, useState } from "react";
import { useErp } from "./ErpContext";
import type { EtapaCliente } from "../../types/erp";

const etapas: ("Todas" | EtapaCliente)[] = ["Todas", "Prospecto", "Negociación", "Cliente"];

export default function Clientes() {
  const { clientes } = useErp();
  const [etapa, setEtapa] = useState<(typeof etapas)[number]>("Todas");
  const [q, setQ] = useState("");

  const visibles = useMemo(() => {
    const t = q.trim().toLowerCase();
    return clientes.filter(
      (c) =>
        (etapa === "Todas" || c.etapa === etapa) &&
        (!t || `${c.nombre} ${c.correo} ${c.interes}`.toLowerCase().includes(t)),
    );
  }, [clientes, etapa, q]);

  const clase = (e: EtapaCliente) =>
    e === "Cliente" ? "pagado" : e === "Negociación" ? "pendiente" : "prospecto";

  return (
    <>
      <div className="erp-titulo">
        <h1>Clientes</h1>
        <p>Contactos del CRM vinculados a operaciones del ERP.</p>
      </div>

      <section className="erp-card" aria-label="Lista de clientes">
        <div className="erp-filtros">
          <div className="erp-campo erp-busqueda">
            <label htmlFor="c-buscar">Buscar</label>
            <input
              id="c-buscar"
              type="search"
              placeholder="Nombre, correo o interés…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="erp-campo">
            <label htmlFor="c-etapa">Etapa</label>
            <select id="c-etapa" value={etapa} onChange={(e) => setEtapa(e.target.value as typeof etapa)}>
              {etapas.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Interés</th>
                <th>Etapa</th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>
                    <strong>{c.nombre}</strong>
                  </td>
                  <td>{c.correo}</td>
                  <td>{c.telefono}</td>
                  <td>{c.interes}</td>
                  <td>
                    <span className={`erp-badge ${clase(c.etapa)}`}>{c.etapa}</span>
                  </td>
                </tr>
              ))}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={6} className="erp-vacio">
                    Sin resultados para ese filtro.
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
