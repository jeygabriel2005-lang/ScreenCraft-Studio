import { useMemo, useState } from "react";
import { useCrm } from "./CrmContext";
import GraficaBarras from "./GraficaBarras";
import MapaZonas from "./MapaZonas";
import { FECHA_FIN, FECHA_INICIO, ventas, tiposVenta } from "../../data/crm/ventas";
import { zonas } from "../../data/crm/zonas";
import {
  COMISION,
  diasEntre,
  enRango,
  fechaMedia,
  formatoPorcentaje,
  nombreZona,
  porDia,
  porTipo,
  porVendedor,
  porZona,
  sumar,
  sumarDias,
  variacion,
} from "../../utils/crm";
import { descargarCSV, formatoMXN } from "../../utils/formato";

const atajos = [
  { etiqueta: "Últimos 7 días", dias: 7 },
  { etiqueta: "Últimos 30 días", dias: 30 },
  { etiqueta: "Últimos 60 días", dias: 60 },
  { etiqueta: "Todo el periodo", dias: diasEntre(FECHA_INICIO, FECHA_FIN) + 1 },
];

export default function Resumen() {
  const { contactos, notificar } = useCrm();
  const [desde, setDesde] = useState(sumarDias(FECHA_FIN, -29));
  const [hasta, setHasta] = useState(FECHA_FIN);
  const [verTodas, setVerTodas] = useState(false);

  // Si el usuario pone las fechas al revés, se avisa y se usan ordenadas
  const invertido = desde > hasta;
  const [d, h] = invertido ? [hasta, desde] : [desde, hasta];

  const calculos = useMemo(() => {
    const dias = diasEntre(d, h) + 1;
    const enPeriodo = enRango(ventas, d, h);
    const total = sumar(enPeriodo);

    const prevHasta = sumarDias(d, -1);
    const prevDesde = sumarDias(prevHasta, -(dias - 1));
    const hayPrevio = prevDesde >= FECHA_INICIO;
    const totalPrevio = hayPrevio ? sumar(enRango(ventas, prevDesde, prevHasta)) : 0;

    const serie = porDia(ventas, d, h);
    const mejor = serie.reduce((a, b) => (b.total > a.total ? b : a), serie[0]);

    const abiertos = contactos.filter((c) => c.etapa !== "Cerrado");
    const cerrados = contactos.length - abiertos.length;

    return {
      dias,
      enPeriodo,
      total,
      cuantas: enPeriodo.length,
      ticket: enPeriodo.length ? total / enPeriodo.length : 0,
      mejor,
      cambio: hayPrevio ? variacion(total, totalPrevio) : null,
      totalPrevio,
      serie,
      zonas: porZona(enPeriodo, zonas),
      tipos: porTipo(enPeriodo, tiposVenta),
      vendedores: porVendedor(enPeriodo),
      pipelineValor: abiertos.reduce((s, c) => s + c.valorEstimado, 0),
      abiertos: abiertos.length,
      conversion: contactos.length ? (cerrados / contactos.length) * 100 : 0,
      ordenadas: [...enPeriodo].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id.localeCompare(a.id)),
    };
  }, [d, h, contactos]);

  const maxTipo = Math.max(...calculos.tipos.map((t) => t.total), 1);
  const visibles = verTodas ? calculos.ordenadas : calculos.ordenadas.slice(0, 10);

  const cambioTexto =
    calculos.cambio === null ? "—" : formatoPorcentaje(calculos.cambio);
  const cambioClase = calculos.cambio === null ? "" : calculos.cambio >= 0 ? "pos" : "neg";

  const kpis = [
    { etiqueta: "Ingresos por campañas", valor: formatoMXN(calculos.total), nota: `${calculos.dias} ${calculos.dias === 1 ? "día" : "días"} seleccionados` },
    { etiqueta: "Campañas vendidas", valor: String(calculos.cuantas), nota: `${(calculos.cuantas / calculos.dias).toFixed(1)} por día en promedio` },
    { etiqueta: "Ticket promedio", valor: formatoMXN(calculos.ticket), nota: "Ingreso por campaña" },
    {
      etiqueta: "Mejor día",
      valor: calculos.mejor.total > 0 ? fechaMedia(calculos.mejor.fecha) : "—",
      nota: calculos.mejor.total > 0 ? `${formatoMXN(calculos.mejor.total)} · ${calculos.mejor.ventas.length} ${calculos.mejor.ventas.length === 1 ? "venta" : "ventas"}` : "Sin ventas en el periodo",
    },
    {
      etiqueta: "Vs. periodo anterior",
      valor: cambioTexto,
      clase: cambioClase,
      nota: calculos.cambio === null ? "Sin datos del periodo anterior" : `Antes: ${formatoMXN(calculos.totalPrevio)}`,
    },
    {
      etiqueta: "Pipeline abierto",
      valor: formatoMXN(calculos.pipelineValor),
      nota: `${calculos.abiertos} oportunidades · conversión ${calculos.conversion.toFixed(0)} %`,
    },
  ];

  const exportar = () => {
    descargarCSV(`ventas-${d}_a_${h}.csv`, [
      ["ID", "Fecha", "Anunciante", "Espacio", "Tipo", "Zona", "Vendedor", "Monto MXN"],
      ...calculos.ordenadas.map((v) => [v.id, v.fecha, v.cliente, v.espacio, v.tipo, nombreZona(v.zona, zonas), v.vendedor, v.monto]),
    ]);
    notificar("Campañas del periodo exportadas a CSV");
  };

  const cambiar = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) set(e.target.value);
  };

  return (
    <>
      <div className="erp-titulo">
        <h1>Resumen comercial</h1>
        <p>Ingresos por campañas, espacios vendidos y zonas del periodo que elijas.</p>
      </div>

      <section className="erp-card" aria-label="Selector de periodo">
        <div className="crm-rango">
          <div className="erp-campo">
            <label htmlFor="r-desde">Desde</label>
            <input id="r-desde" type="date" min={FECHA_INICIO} max={FECHA_FIN} value={desde} onChange={cambiar(setDesde)} aria-invalid={invertido} />
          </div>
          <div className="erp-campo">
            <label htmlFor="r-hasta">Hasta</label>
            <input id="r-hasta" type="date" min={FECHA_INICIO} max={FECHA_FIN} value={hasta} onChange={cambiar(setHasta)} aria-invalid={invertido} />
          </div>
          <div className="erp-chips" role="group" aria-label="Periodos rápidos">
            {atajos.map((a) => {
              const ini = sumarDias(FECHA_FIN, -(a.dias - 1));
              const activo = d === ini && h === FECHA_FIN;
              return (
                <button
                  key={a.etiqueta}
                  className={"erp-chip" + (activo ? " activo" : "")}
                  aria-pressed={activo}
                  onClick={() => {
                    setDesde(ini);
                    setHasta(FECHA_FIN);
                  }}
                >
                  {a.etiqueta}
                </button>
              );
            })}
          </div>
        </div>
        {invertido && (
          <p className="erp-error" role="alert" style={{ marginTop: 10 }}>
            La fecha inicial es posterior a la final. Mostramos el periodo con las fechas ordenadas.
          </p>
        )}
        <p className="erp-nota" style={{ marginTop: 10 }}>
          Mostrando del <strong>{fechaMedia(d)}</strong> al <strong>{fechaMedia(h)}</strong>. Datos disponibles del {fechaMedia(FECHA_INICIO)} al {fechaMedia(FECHA_FIN)}.
        </p>
      </section>

      <section className="erp-kpis seis" aria-label="Indicadores clave">
        {kpis.map((k) => (
          <article key={k.etiqueta} className="erp-card erp-kpi">
            <span className="erp-label">{k.etiqueta}</span>
            <strong className={k.clase ? `crm-delta ${k.clase}` : ""}>{k.valor}</strong>
            <span className="erp-nota">{k.nota}</span>
          </article>
        ))}
      </section>

      <section className="erp-card" aria-labelledby="h-barras">
        <GraficaBarras datos={calculos.serie} />
      </section>

      <section className="erp-card" aria-labelledby="h-mapa">
        <h2 id="h-mapa">Ventas por zona</h2>
        <MapaZonas datos={calculos.zonas} />
      </section>

      <div className="erp-dos-col">
        <section className="erp-card" aria-labelledby="h-tipos">
          <h2 id="h-tipos">Ingresos por tipo de espacio</h2>
          <div className="erp-barras">
            {calculos.tipos.map((t) => (
              <div key={t.tipo} className="erp-barra-fila">
                <span className="erp-barra-etiqueta">{t.tipo}</span>
                <div className="erp-barra-pista">
                  <div className="erp-barra" style={{ width: `${(t.total / maxTipo) * 100}%` }} />
                </div>
                <span className="erp-barra-valor">{formatoMXN(t.total)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="erp-card" aria-labelledby="h-vendedores">
          <h2 id="h-vendedores">Ventas por vendedor</h2>
          <div className="erp-tabla-wrap">
            <table className="erp-tabla crm-chica">
              <thead>
                <tr>
                  <th>Vendedor</th>
                  <th className="num">Ventas</th>
                  <th className="num">Ingresos</th>
                  <th className="num">Comisión {COMISION * 100} %</th>
                </tr>
              </thead>
              <tbody>
                {calculos.vendedores.map((v) => (
                  <tr key={v.vendedor}>
                    <td>
                      <strong>{v.vendedor}</strong>
                    </td>
                    <td className="num">{v.ventas}</td>
                    <td className="num">{formatoMXN(v.total)}</td>
                    <td className="num">{formatoMXN(v.comision)}</td>
                  </tr>
                ))}
                {calculos.vendedores.length === 0 && (
                  <tr>
                    <td colSpan={4} className="erp-vacio">
                      Sin ventas en este periodo.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="erp-card" aria-labelledby="h-ventas">
        <div className="erp-card-cab">
          <h2 id="h-ventas">Campañas vendidas en el periodo ({calculos.cuantas})</h2>
          <button className="erp-btn chico" onClick={exportar} disabled={calculos.cuantas === 0}>
            Exportar CSV
          </button>
        </div>
        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Anunciante</th>
                <th>Espacio</th>
                <th>Zona</th>
                <th>Vendedor</th>
                <th className="num">Monto</th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((v) => (
                <tr key={v.id}>
                  <td>{fechaMedia(v.fecha)}</td>
                  <td>
                    <strong>{v.cliente}</strong>
                  </td>
                  <td>{v.espacio}</td>
                  <td>{nombreZona(v.zona, zonas)}</td>
                  <td>{v.vendedor}</td>
                  <td className="num">{formatoMXN(v.monto)}</td>
                </tr>
              ))}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={6} className="erp-vacio">
                    No hay campañas vendidas en este periodo. Amplía las fechas para ver más.
                  </td>
                </tr>
              )}
            </tbody>
            {calculos.cuantas > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={5}>
                    <strong>Total del periodo</strong>
                  </td>
                  <td className="num">
                    <strong>{formatoMXN(calculos.total)}</strong>
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
        {calculos.ordenadas.length > 10 && (
          <div className="erp-acciones">
            <button className="erp-btn" onClick={() => setVerTodas((v) => !v)}>
              {verTodas ? "Ver menos" : `Ver las ${calculos.ordenadas.length} campañas`}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
