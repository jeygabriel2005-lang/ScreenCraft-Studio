import { useMemo, useState, type FormEvent } from "react";
import { useErp } from "./ErpContext";
import { formatoMXN, siguienteId } from "../../utils/formato";
import type { Activo, EstatusActivo, TipoActivo } from "../../types/erp";

const tipos: TipoActivo[] = ["Residencia", "Terreno", "Local", "Marina"];
const estatuses: EstatusActivo[] = ["Disponible", "Apartado", "Vendido"];

const vacio = { nombre: "", tipo: "Residencia" as TipoActivo, ubicacion: "", valor: "" };

export default function Inventario() {
  const { activos, agregarActivo, actualizarActivo, eliminarActivo } = useErp();
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<"Todos" | EstatusActivo>("Todos");
  const [mostrarForm, setMostrarForm] = useState(false);
  const [form, setForm] = useState(vacio);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [porEliminar, setPorEliminar] = useState<Activo | null>(null);

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return activos.filter(
      (a) =>
        (filtro === "Todos" || a.estatus === filtro) &&
        (!q || `${a.nombre} ${a.ubicacion} ${a.tipo} ${a.id}`.toLowerCase().includes(q)),
    );
  }, [activos, busqueda, filtro]);

  const validar = () => {
    const e: Record<string, string> = {};
    if (form.nombre.trim().length < 3) e.nombre = "Escribe un nombre de al menos 3 caracteres.";
    if (!form.ubicacion.trim()) e.ubicacion = "Indica la ubicación del activo.";
    const v = Number(form.valor);
    if (!form.valor || Number.isNaN(v) || v <= 0) e.valor = "Ingresa un valor mayor a cero.";
    return e;
  };

  const guardar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;
    agregarActivo({
      id: siguienteId("A", activos.map((a) => a.id)),
      nombre: form.nombre.trim(),
      tipo: form.tipo,
      ubicacion: form.ubicacion.trim(),
      valor: Number(form.valor),
      estatus: "Disponible",
    });
    setForm(vacio);
    setMostrarForm(false);
  };

  const cancelar = () => {
    setForm(vacio);
    setErrores({});
    setMostrarForm(false);
  };

  return (
    <>
      <div className="erp-titulo erp-titulo-fila">
        <div>
          <h1>Inventario</h1>
          <p>Propiedades, terrenos y amarres del portafolio.</p>
        </div>
        {!mostrarForm && (
          <button className="erp-btn primario" onClick={() => setMostrarForm(true)}>
            + Nuevo activo
          </button>
        )}
      </div>

      {mostrarForm && (
        <form className="erp-card erp-form" onSubmit={guardar} noValidate aria-label="Formulario de nuevo activo">
          <h2>Nuevo activo</h2>
          <div className="erp-form-grid">
            <div className="erp-campo">
              <label htmlFor="f-nombre">Nombre</label>
              <input
                id="f-nombre"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                aria-invalid={!!errores.nombre}
                aria-describedby={errores.nombre ? "e-nombre" : undefined}
                autoFocus
              />
              {errores.nombre && (
                <span id="e-nombre" className="erp-error">
                  {errores.nombre}
                </span>
              )}
            </div>
            <div className="erp-campo">
              <label htmlFor="f-tipo">Tipo</label>
              <select
                id="f-tipo"
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value as TipoActivo })}
              >
                {tipos.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="erp-campo">
              <label htmlFor="f-ubicacion">Ubicación</label>
              <input
                id="f-ubicacion"
                value={form.ubicacion}
                onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                aria-invalid={!!errores.ubicacion}
                aria-describedby={errores.ubicacion ? "e-ubicacion" : undefined}
              />
              {errores.ubicacion && (
                <span id="e-ubicacion" className="erp-error">
                  {errores.ubicacion}
                </span>
              )}
            </div>
            <div className="erp-campo">
              <label htmlFor="f-valor">Valor (MXN)</label>
              <input
                id="f-valor"
                type="number"
                min="0"
                inputMode="numeric"
                value={form.valor}
                onChange={(e) => setForm({ ...form, valor: e.target.value })}
                aria-invalid={!!errores.valor}
                aria-describedby={errores.valor ? "e-valor" : undefined}
              />
              {errores.valor && (
                <span id="e-valor" className="erp-error">
                  {errores.valor}
                </span>
              )}
            </div>
          </div>
          <div className="erp-acciones">
            <button type="submit" className="erp-btn primario">
              Guardar activo
            </button>
            <button type="button" className="erp-btn" onClick={cancelar}>
              Cancelar
            </button>
          </div>
        </form>
      )}

      <section className="erp-card" aria-label="Tabla de activos">
        <div className="erp-filtros">
          <div className="erp-campo erp-busqueda">
            <label htmlFor="busqueda">Buscar</label>
            <input
              id="busqueda"
              type="search"
              placeholder="Nombre, ubicación o tipo…"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div className="erp-campo">
            <label htmlFor="filtro">Estatus</label>
            <select id="filtro" value={filtro} onChange={(e) => setFiltro(e.target.value as typeof filtro)}>
              <option>Todos</option>
              {estatuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <span className="erp-nota erp-contador">
            {visibles.length} de {activos.length} activos
          </span>
        </div>

        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Activo</th>
                <th>Tipo</th>
                <th>Ubicación</th>
                <th className="num">Valor</th>
                <th>Estatus</th>
                <th>
                  <span className="erp-sr">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>
                    <strong>{a.nombre}</strong>
                  </td>
                  <td>{a.tipo}</td>
                  <td>{a.ubicacion}</td>
                  <td className="num">{formatoMXN(a.valor)}</td>
                  <td>
                    <select
                      className={`erp-select-badge ${a.estatus.toLowerCase()}`}
                      value={a.estatus}
                      aria-label={`Estatus de ${a.nombre}`}
                      onChange={(e) => actualizarActivo(a.id, { estatus: e.target.value as EstatusActivo })}
                    >
                      {estatuses.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      className="erp-btn peligro chico"
                      onClick={() => setPorEliminar(a)}
                      aria-label={`Eliminar ${a.nombre}`}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={7} className="erp-vacio">
                    No se encontraron activos con esos criterios. Prueba con otra búsqueda o quita los filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {porEliminar && (
        <div className="erp-modal-fondo" onClick={() => setPorEliminar(null)}>
          <div
            className="erp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="t-eliminar"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === "Escape" && setPorEliminar(null)}
          >
            <h2 id="t-eliminar">¿Eliminar este activo?</h2>
            <p>
              Se eliminará <strong>{porEliminar.nombre}</strong> ({formatoMXN(porEliminar.valor)}) del inventario.
              Puedes restablecer los datos de ejemplo desde Reportes.
            </p>
            <div className="erp-acciones">
              <button
                className="erp-btn peligro"
                onClick={() => {
                  eliminarActivo(porEliminar.id);
                  setPorEliminar(null);
                }}
              >
                Sí, eliminar
              </button>
              <button className="erp-btn" onClick={() => setPorEliminar(null)} autoFocus>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
