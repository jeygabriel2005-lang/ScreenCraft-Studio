import { useCrm } from "./CrmContext";
import { ETAPAS } from "../../data/crm/contactos";
import { fechaMedia } from "../../utils/crm";
import { formatoMXN } from "../../utils/formato";

export default function Pipeline() {
  const { contactos, mover } = useCrm();

  const abiertos = contactos.filter((c) => c.etapa !== "Cerrado");
  const cerrados = contactos.filter((c) => c.etapa === "Cerrado");
  const valorAbierto = abiertos.reduce((s, c) => s + c.valorEstimado, 0);
  const valorCerrado = cerrados.reduce((s, c) => s + c.valorEstimado, 0);
  const conversion = contactos.length ? (cerrados.length / contactos.length) * 100 : 0;

  const kpis = [
    { etiqueta: "Oportunidades abiertas", valor: String(abiertos.length), nota: "Aún sin cerrar" },
    { etiqueta: "Valor en el pipeline", valor: formatoMXN(valorAbierto), nota: "Suma de valores estimados" },
    { etiqueta: "Cerradas", valor: formatoMXN(valorCerrado), nota: `${cerrados.length} operaciones` },
    { etiqueta: "Tasa de conversión", valor: `${conversion.toFixed(0)} %`, nota: "Cerradas entre todas" },
  ];

  return (
    <>
      <div className="erp-titulo">
        <h1>Pipeline de ventas</h1>
        <p>Mueve cada oportunidad por las etapas con las flechas de su tarjeta.</p>
      </div>

      <section className="erp-kpis" aria-label="Resumen del pipeline">
        {kpis.map((k) => (
          <article key={k.etiqueta} className="erp-card erp-kpi">
            <span className="erp-label">{k.etiqueta}</span>
            <strong>{k.valor}</strong>
            <span className="erp-nota">{k.nota}</span>
          </article>
        ))}
      </section>

      <div className="crm-kanban">
        {ETAPAS.map((etapa, idx) => {
          const items = contactos.filter((c) => c.etapa === etapa);
          const total = items.reduce((s, c) => s + c.valorEstimado, 0);
          return (
            <section key={etapa} className="crm-col" aria-labelledby={`col-${idx}`}>
              <header className="crm-col-cab">
                <h2 id={`col-${idx}`}>{etapa}</h2>
                <span className="erp-nota">
                  {items.length} · {formatoMXN(total)}
                </span>
              </header>
              <div className="crm-col-lista">
                {items.map((c) => (
                  <article key={c.id} className="crm-tarjeta">
                    <strong>{c.nombre}</strong>
                    <span className="erp-nota">{c.interes}</span>
                    <span className="crm-tarjeta-valor">{formatoMXN(c.valorEstimado)}</span>
                    <span className="erp-nota">Último contacto: {fechaMedia(c.ultimoContacto)}</span>
                    <div className="crm-mover">
                      <button
                        className="erp-btn chico"
                        disabled={idx === 0}
                        onClick={() => mover(c.id, ETAPAS[idx - 1])}
                        aria-label={`Mover a ${ETAPAS[idx - 1] ?? "etapa anterior"}: ${c.nombre}`}
                      >
                        ←
                      </button>
                      <button
                        className="erp-btn chico"
                        disabled={idx === ETAPAS.length - 1}
                        onClick={() => mover(c.id, ETAPAS[idx + 1])}
                        aria-label={`Mover a ${ETAPAS[idx + 1] ?? "etapa siguiente"}: ${c.nombre}`}
                      >
                        →
                      </button>
                    </div>
                  </article>
                ))}
                {items.length === 0 && <p className="crm-col-vacia">Sin oportunidades en esta etapa.</p>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
