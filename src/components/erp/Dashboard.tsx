import { Link } from "react-router-dom";
import { useErp } from "./ErpContext";
import { formatoMXN, formatoFecha } from "../../utils/formato";
import type { TipoActivo } from "../../types/erp";

const tipos: TipoActivo[] = ["Residencia", "Terreno", "Local", "Marina"];

export default function Dashboard() {
  const { activos, pagos, clientes } = useErp();

  const disponibles = activos.filter((a) => a.estatus === "Disponible");
  const vendidos = activos.filter((a) => a.estatus === "Vendido");
  const valorDisponible = disponibles.reduce((s, a) => s + a.valor, 0);
  const ventas = vendidos.reduce((s, a) => s + a.valor, 0);
  const porCobrar = pagos.filter((p) => p.estatus !== "Pagado").reduce((s, p) => s + p.monto, 0);

  const kpis = [
    { etiqueta: "Activos en portafolio", valor: String(activos.length), nota: `${disponibles.length} disponibles` },
    { etiqueta: "Valor disponible", valor: formatoMXN(valorDisponible), nota: "Inventario por vender" },
    { etiqueta: "Ventas cerradas", valor: formatoMXN(ventas), nota: `${vendidos.length} operaciones` },
    { etiqueta: "Por cobrar", valor: formatoMXN(porCobrar), nota: "Pendientes y vencidos" },
  ];

  const valorPorTipo = tipos.map((t) => ({
    tipo: t,
    total: activos.filter((a) => a.tipo === t).reduce((s, a) => s + a.valor, 0),
  }));
  const max = Math.max(...valorPorTipo.map((v) => v.total), 1);

  const recientes = [...pagos].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 5);
  const nombreCliente = (id: string) => clientes.find((c) => c.id === id)?.nombre ?? id;

  return (
    <>
      <div className="erp-titulo">
        <h1>Dashboard</h1>
        <p>Resumen general del portafolio, ventas y cobranza.</p>
      </div>

      <section className="erp-kpis" aria-label="Indicadores clave">
        {kpis.map((k) => (
          <article key={k.etiqueta} className="erp-card erp-kpi">
            <span className="erp-label">{k.etiqueta}</span>
            <strong>{k.valor}</strong>
            <span className="erp-nota">{k.nota}</span>
          </article>
        ))}
      </section>

      <div className="erp-dos-col">
        <section className="erp-card" aria-labelledby="h-grafica">
          <h2 id="h-grafica">Valor del portafolio por tipo de activo</h2>
          <div className="erp-barras" role="img" aria-label="Gráfica de barras con el valor total por tipo de activo">
            {valorPorTipo.map((v) => (
              <div key={v.tipo} className="erp-barra-fila">
                <span className="erp-barra-etiqueta">{v.tipo}</span>
                <div className="erp-barra-pista">
                  <div className="erp-barra" style={{ width: `${(v.total / max) * 100}%` }} />
                </div>
                <span className="erp-barra-valor">{formatoMXN(v.total)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="erp-card" aria-labelledby="h-pagos">
          <div className="erp-card-cab">
            <h2 id="h-pagos">Movimientos recientes</h2>
            <Link to="../finanzas" className="erp-enlace">
              Ver todo
            </Link>
          </div>
          <ul className="erp-lista">
            {recientes.map((p) => (
              <li key={p.id}>
                <div>
                  <strong>{p.concepto}</strong>
                  <span className="erp-nota">
                    {nombreCliente(p.clienteId)} · {formatoFecha(p.fecha)}
                  </span>
                </div>
                <div className="erp-lista-der">
                  <span>{formatoMXN(p.monto)}</span>
                  <span className={`erp-badge ${p.estatus.toLowerCase()}`}>{p.estatus}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
