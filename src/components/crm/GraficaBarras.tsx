import { useState } from "react";
import { formatoCompacto, formatoMXN } from "../../utils/formato";
import { fechaCorta, fechaLarga, fechaMedia, maximoLimpio, type DiaResumen } from "../../utils/crm";

const W = 900;
const H = 320;
const M = { t: 16, r: 16, b: 44, l: 64 };
const IW = W - M.l - M.r;
const IH = H - M.t - M.b;

const mayuscula = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);

/** Barra con las esquinas superiores redondeadas y la base pegada al eje */
const rutaBarra = (x: number, y: number, w: number, h: number, r: number): string => {
  const radio = Math.max(0, Math.min(r, w / 2, h));
  return `M${x},${y + h}V${y + radio}Q${x},${y} ${x + radio},${y}H${x + w - radio}Q${x + w},${y} ${x + w},${y + radio}V${y + h}Z`;
};

export default function GraficaBarras({ datos }: { datos: DiaResumen[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [verTabla, setVerTabla] = useState(false);

  const maxDato = Math.max(...datos.map((d) => d.total), 0);
  const max = maximoLimpio(maxDato);
  const ticks = [0, 1, 2, 3, 4].map((i) => (max * i) / 4);
  const banda = IW / Math.max(datos.length, 1);
  const anchoBarra = Math.max(2, Math.min(banda * 0.66, 26));
  const paso = Math.ceil(datos.length / 8);
  const y = (v: number) => M.t + IH - (v / max) * IH;

  const activo = hover !== null ? datos[hover] : null;
  const centro = hover !== null ? M.l + hover * banda + banda / 2 : 0;
  const izquierda = Math.min(Math.max((centro / W) * 100, 14), 86);
  const totalPeriodo = datos.reduce((s, d) => s + d.total, 0);

  return (
    <div>
      <div className="erp-card-cab">
        <h2 id="h-barras">Ingresos por día</h2>
        <button className="erp-btn chico" onClick={() => setVerTabla((v) => !v)} aria-pressed={verTabla}>
          {verTabla ? "Ver gráfica" : "Ver como tabla"}
        </button>
      </div>

      {verTabla ? (
        <div className="crm-tabla-scroll" tabIndex={0} aria-label="Tabla de ingresos por día">
          <table className="erp-tabla crm-chica">
            <thead>
              <tr>
                <th>Fecha</th>
                <th className="num">Ventas</th>
                <th className="num">Ingresos</th>
              </tr>
            </thead>
            <tbody>
              {datos.map((d) => (
                <tr key={d.fecha}>
                  <td>{fechaMedia(d.fecha)}</td>
                  <td className="num">{d.ventas.length}</td>
                  <td className="num">{formatoMXN(d.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="crm-grafica-scroll">
          <div className="crm-grafica" onMouseLeave={() => setHover(null)}>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`Gráfica de barras de ingresos diarios del ${fechaMedia(datos[0].fecha)} al ${fechaMedia(
                datos[datos.length - 1].fecha,
              )}. Total del periodo: ${formatoMXN(totalPeriodo)}. Pasa el cursor sobre un día para ver el detalle.`}
            >
              {/* cuadrícula */}
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} className={t === 0 ? "crm-eje" : "crm-rejilla"} />
                  <text x={M.l - 10} y={y(t) + 4} textAnchor="end" className="crm-txt">
                    ${formatoCompacto(t)}
                  </text>
                </g>
              ))}

              {/* franja y guía del día señalado */}
              {hover !== null && (
                <>
                  <rect x={M.l + hover * banda} y={M.t} width={banda} height={IH} className="crm-franja" />
                  <line x1={centro} x2={centro} y1={M.t} y2={M.t + IH} className="crm-guia" />
                </>
              )}

              {/* barras */}
              {datos.map((d, i) => {
                const h = (d.total / max) * IH;
                if (h <= 0) return null;
                const x = M.l + i * banda + (banda - anchoBarra) / 2;
                return (
                  <path
                    key={d.fecha}
                    d={rutaBarra(x, y(d.total), anchoBarra, h, 4)}
                    className={"crm-barra" + (hover === i ? " activa" : "")}
                  />
                );
              })}

              {/* etiquetas del eje X */}
              {datos.map((d, i) =>
                i % paso === 0 ? (
                  <text key={d.fecha} x={M.l + i * banda + banda / 2} y={H - 16} textAnchor="middle" className="crm-txt">
                    {fechaCorta(d.fecha)}
                  </text>
                ) : null,
              )}

              {/* zonas sensibles al cursor (una por día, más anchas que la barra) */}
              {datos.map((d, i) => (
                <rect
                  key={d.fecha}
                  x={M.l + i * banda}
                  y={M.t}
                  width={banda}
                  height={IH}
                  fill="transparent"
                  onMouseEnter={() => setHover(i)}
                  onMouseMove={() => hover !== i && setHover(i)}
                  onClick={() => setHover(i)}
                />
              ))}
            </svg>

            {activo && (
              <div className="crm-tooltip" style={{ left: `${izquierda}%`, top: 8 }} role="status">
                <strong>{mayuscula(fechaLarga(activo.fecha))}</strong>
                <span className="crm-tt-fila">
                  {activo.ventas.length} {activo.ventas.length === 1 ? "venta" : "ventas"}
                </span>
                <span className="crm-tt-monto">{formatoMXN(activo.total)}</span>
                {activo.ventas.length > 0 && (
                  <ul>
                    {activo.ventas.slice(0, 3).map((v) => (
                      <li key={v.id}>
                        {v.espacio} · {v.cliente}
                      </li>
                    ))}
                    {activo.ventas.length > 3 && <li>+{activo.ventas.length - 3} más</li>}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
