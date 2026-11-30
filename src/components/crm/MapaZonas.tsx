import { useState } from "react";
import { formatoMXN } from "../../utils/formato";
import type { DatoZona } from "../../utils/crm";
import type { ZonaId } from "../../types/crm";

const radio = (n: number, max: number): number => (n === 0 ? 10 : 16 + 26 * Math.sqrt(n / Math.max(max, 1)));

export default function MapaZonas({ datos }: { datos: DatoZona[] }) {
  const [hover, setHover] = useState<ZonaId | null>(null);

  const max = Math.max(...datos.map((d) => d.ventas), 1);
  const totalVentas = datos.reduce((s, d) => s + d.ventas, 0);
  const activo = datos.find((d) => d.zona.id === hover) ?? null;
  const ranking = [...datos].sort((a, b) => b.ventas - a.ventas || b.total - a.total);

  return (
    <div className="crm-mapa-grid">
      <div className="crm-mapa">
        <svg
          viewBox="0 0 600 400"
          role="group"
          aria-label="Mapa esquemático de Tuxpan con las ventas por zona. Pasa el cursor sobre cada círculo para ver el detalle."
        >
          {/* mar y tierra */}
          <rect width="600" height="400" className="mapa-mar" />
          <path
            d="M0,0 L440,0 C470,60 430,110 455,170 C470,215 520,250 535,300 C548,345 520,380 535,400 L0,400 Z"
            className="mapa-tierra"
          />
          {/* río Tuxpan */}
          <path
            d="M0,262 C90,238 150,292 250,258 S380,196 485,210"
            fill="none"
            strokeWidth="22"
            strokeLinecap="round"
            className="mapa-rio"
          />
          <ellipse cx="375" cy="226" rx="46" ry="11" className="mapa-tierra mapa-isla" />

          <text x="500" y="110" className="mapa-etiqueta mapa-mar-txt" textAnchor="middle">
            Golfo
          </text>
          <text x="500" y="128" className="mapa-etiqueta mapa-mar-txt" textAnchor="middle">
            de México
          </text>
          <text x="70" y="290" className="mapa-etiqueta mapa-mar-txt">
            Río Tuxpan
          </text>
          <text x="14" y="388" className="mapa-nota">
            Mapa esquemático, sin escala
          </text>
          <g className="mapa-norte" transform="translate(40,40)">
            <path d="M0,-18 L7,6 L0,1 L-7,6 Z" />
            <text y="24" textAnchor="middle">
              N
            </text>
          </g>

          {/* burbujas: el tamaño depende del número de ventas */}
          {datos.map((d) => {
            const r = radio(d.ventas, max);
            const sel = hover === d.zona.id;
            return (
              <g
                key={d.zona.id}
                tabIndex={0}
                role="img"
                aria-label={`${d.zona.nombre}: ${d.ventas} ventas por ${formatoMXN(d.total)}`}
                className={"mapa-zona" + (sel ? " activa" : "") + (d.ventas === 0 ? " vacia" : "")}
                onMouseEnter={() => setHover(d.zona.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(d.zona.id)}
                onBlur={() => setHover(null)}
              >
                <circle cx={d.zona.x} cy={d.zona.y} r={r + 10} fill="transparent" />
                <circle cx={d.zona.x} cy={d.zona.y} r={r} className="mapa-burbuja" />
                <text x={d.zona.x} y={d.zona.y + 5} textAnchor="middle" className="mapa-num">
                  {d.ventas}
                </text>
                <text x={d.zona.x} y={d.zona.y + r + 16} textAnchor="middle" className="mapa-zona-nombre">
                  {d.zona.nombre}
                </text>
              </g>
            );
          })}
        </svg>

        {activo && (
          <div
            className="crm-tooltip crm-tt-mapa"
            style={{ left: `${(activo.zona.x / 600) * 100}%`, top: `${(activo.zona.y / 400) * 100}%` }}
            role="status"
          >
            <strong>{activo.zona.nombre}</strong>
            <span className="crm-tt-fila">
              {activo.ventas} {activo.ventas === 1 ? "venta" : "ventas"}
              {totalVentas > 0 && ` · ${((activo.ventas / totalVentas) * 100).toFixed(0)} % del total`}
            </span>
            <span className="crm-tt-monto">{formatoMXN(activo.total)}</span>
          </div>
        )}
      </div>

      <div>
        <h3 className="crm-subtitulo">Ranking de zonas</h3>
        <ol className="crm-ranking">
          {ranking.map((d) => (
            <li
              key={d.zona.id}
              className={hover === d.zona.id ? "activa" : ""}
              onMouseEnter={() => setHover(d.zona.id)}
              onMouseLeave={() => setHover(null)}
            >
              <div className="crm-ranking-cab">
                <span>{d.zona.nombre}</span>
                <strong>
                  {d.ventas} {d.ventas === 1 ? "venta" : "ventas"}
                </strong>
              </div>
              <div className="erp-barra-pista">
                <div className="erp-barra" style={{ width: `${(d.ventas / max) * 100}%` }} />
              </div>
              <span className="erp-nota">{formatoMXN(d.total)}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
