import { useErp } from "./ErpContext";
import { descargarCSV, formatoMXN } from "../../utils/formato";
import type { EstatusActivo, TipoActivo } from "../../types/erp";

const tipos: TipoActivo[] = ["Residencia", "Terreno", "Local", "Marina"];
const estatuses: EstatusActivo[] = ["Disponible", "Apartado", "Vendido"];

export default function Reportes() {
  const { activos, pagos, restablecer, notificar } = useErp();

  const exportarInventario = () => {
    descargarCSV("inventario-tuxpan.csv", [
      ["ID", "Nombre", "Tipo", "Ubicación", "Valor MXN", "Estatus"],
      ...activos.map((a) => [a.id, a.nombre, a.tipo, a.ubicacion, a.valor, a.estatus]),
    ]);
    notificar("Inventario exportado a CSV");
  };

  const exportarPagos = () => {
    descargarCSV("pagos-tuxpan.csv", [
      ["Folio", "Concepto", "Cliente", "Activo", "Fecha", "Monto MXN", "Estatus"],
      ...pagos.map((p) => [p.folio, p.concepto, p.clienteId, p.activoId, p.fecha, p.monto, p.estatus]),
    ]);
    notificar("Pagos exportados a CSV");
  };

  return (
    <>
      <div className="erp-titulo erp-titulo-fila">
        <div>
          <h1>Reportes</h1>
          <p>Resumen del portafolio por tipo y estatus.</p>
        </div>
        <div className="erp-acciones">
          <button className="erp-btn" onClick={() => window.print()}>
            Imprimir / PDF
          </button>
          <button className="erp-btn primario" onClick={exportarInventario}>
            Exportar inventario (CSV)
          </button>
          <button className="erp-btn" onClick={exportarPagos}>
            Exportar pagos (CSV)
          </button>
        </div>
      </div>

      <section className="erp-card" aria-labelledby="h-matriz">
        <h2 id="h-matriz">Valor por tipo de activo y estatus</h2>
        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>Tipo</th>
                {estatuses.map((s) => (
                  <th key={s} className="num">
                    {s}
                  </th>
                ))}
                <th className="num">Total</th>
              </tr>
            </thead>
            <tbody>
              {tipos.map((t) => {
                const fila = estatuses.map((s) =>
                  activos.filter((a) => a.tipo === t && a.estatus === s).reduce((x, a) => x + a.valor, 0),
                );
                return (
                  <tr key={t}>
                    <td>
                      <strong>{t}</strong>
                    </td>
                    {fila.map((v, i) => (
                      <td key={i} className="num">
                        {formatoMXN(v)}
                      </td>
                    ))}
                    <td className="num">
                      <strong>{formatoMXN(fila.reduce((a, b) => a + b, 0))}</strong>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td>
                  <strong>Total</strong>
                </td>
                {estatuses.map((s) => (
                  <td key={s} className="num">
                    <strong>
                      {formatoMXN(activos.filter((a) => a.estatus === s).reduce((x, a) => x + a.valor, 0))}
                    </strong>
                  </td>
                ))}
                <td className="num">
                  <strong>{formatoMXN(activos.reduce((x, a) => x + a.valor, 0))}</strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="erp-card erp-no-print">
        <h2>Datos de demostración</h2>
        <p className="erp-nota">
          Los cambios se guardan solo en este navegador. Puedes volver al estado inicial cuando quieras.
        </p>
        <button className="erp-btn" onClick={restablecer}>
          Restablecer datos de ejemplo
        </button>
      </section>
    </>
  );
}
