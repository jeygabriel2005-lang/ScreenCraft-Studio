import { useMemo, useState, type FormEvent } from "react";
import { useCrm } from "./CrmContext";
import { ETAPAS } from "../../data/crm/contactos";
import { fechaMedia } from "../../utils/crm";
import { formatoMXN, siguienteId } from "../../utils/formato";
import type { EtapaPipeline } from "../../types/crm";

const vacio = { nombre: "", correo: "", telefono: "", interes: "", valor: "" };

const claseEtapa = (e: EtapaPipeline) =>
  e === "Cerrado" ? "pagado" : e === "Prospecto" ? "prospecto" : "pendiente";

export default function Contactos() {
  const { contactos, mover, agregar, restablecer } = useCrm();
  const [q, setQ] = useState("");
  const [etapa, setEtapa] = useState<"Todas" | EtapaPipeline>("Todas");
  const [mostrarForm, setMostrarForm] = useState(false);
  const [form, setForm] = useState(vacio);
  const [errores, setErrores] = useState<Record<string, string>>({});

  const visibles = useMemo(() => {
    const t = q.trim().toLowerCase();
    return contactos.filter(
      (c) =>
        (etapa === "Todas" || c.etapa === etapa) &&
        (!t || `${c.nombre} ${c.correo} ${c.interes}`.toLowerCase().includes(t)),
    );
  }, [contactos, q, etapa]);

  const validar = () => {
    const e: Record<string, string> = {};
    if (form.nombre.trim().length < 3) e.nombre = "Escribe un nombre de al menos 3 caracteres.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) e.correo = "Escribe un correo válido, por ejemplo nombre@dominio.mx.";
    if (form.telefono.replace(/\D/g, "").length < 10) e.telefono = "El teléfono debe tener al menos 10 dígitos.";
    if (!form.interes.trim()) e.interes = "Indica qué le interesa al contacto.";
    const v = Number(form.valor);
    if (!form.valor || Number.isNaN(v) || v <= 0) e.valor = "Ingresa un valor estimado mayor a cero.";
    return e;
  };

  const guardar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;
    agregar({
      id: siguienteId("K", contactos.map((c) => c.id)),
      nombre: form.nombre.trim(),
      correo: form.correo.trim(),
      telefono: form.telefono.trim(),
      interes: form.interes.trim(),
      origen: "Registro manual",
      etapa: "Prospecto",
      valorEstimado: Number(form.valor),
      ultimoContacto: new Date().toISOString().slice(0, 10),
    });
    setForm(vacio);
    setMostrarForm(false);
  };

  const cancelar = () => {
    setForm(vacio);
    setErrores({});
    setMostrarForm(false);
  };

  const campo = (id: keyof typeof vacio, etiqueta: string, tipo = "text") => (
    <div className="erp-campo">
      <label htmlFor={`k-${id}`}>{etiqueta}</label>
      <input
        id={`k-${id}`}
        type={tipo}
        value={form[id]}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        aria-invalid={!!errores[id]}
        aria-describedby={errores[id] ? `e-${id}` : undefined}
        autoFocus={id === "nombre"}
      />
      {errores[id] && (
        <span id={`e-${id}`} className="erp-error">
          {errores[id]}
        </span>
      )}
    </div>
  );

  return (
    <>
      <div className="erp-titulo erp-titulo-fila">
        <div>
          <h1>Prospectos y anunciantes</h1>
          <p>Contactos comerciales con su etapa dentro del pipeline.</p>
        </div>
        {!mostrarForm && (
          <button className="erp-btn primario" onClick={() => setMostrarForm(true)}>
            + Nuevo contacto
          </button>
        )}
      </div>

      {mostrarForm && (
        <form className="erp-card erp-form" onSubmit={guardar} noValidate aria-label="Formulario de nuevo contacto">
          <h2>Nuevo contacto</h2>
          <div className="erp-form-grid">
            {campo("nombre", "Nombre o razón social")}
            {campo("correo", "Correo electrónico", "email")}
            {campo("telefono", "Teléfono", "tel")}
            {campo("interes", "Espacio de interés")}
            {campo("valor", "Valor estimado de la campaña (MXN)", "number")}
          </div>
          <div className="erp-acciones">
            <button type="submit" className="erp-btn primario">
              Guardar contacto
            </button>
            <button type="button" className="erp-btn" onClick={cancelar}>
              Cancelar
            </button>
          </div>
        </form>
      )}

      <section className="erp-card" aria-label="Lista de contactos">
        <div className="erp-filtros">
          <div className="erp-campo erp-busqueda">
            <label htmlFor="k-buscar">Buscar</label>
            <input id="k-buscar" type="search" placeholder="Nombre, correo o interés…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="erp-campo">
            <label htmlFor="k-etapa">Etapa</label>
            <select id="k-etapa" value={etapa} onChange={(e) => setEtapa(e.target.value as typeof etapa)}>
              <option>Todas</option>
              {ETAPAS.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <span className="erp-nota erp-contador">
            {visibles.length} de {contactos.length} contactos
          </span>
        </div>

        <div className="erp-tabla-wrap">
          <table className="erp-tabla">
            <thead>
              <tr>
                <th>Empresa o contacto</th>
                <th>Correo / teléfono</th>
                <th>Interés</th>
                <th>Origen</th>
                <th className="num">Valor estimado</th>
                <th>Último contacto</th>
                <th>Etapa</th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.nombre}</strong>
                  </td>
                  <td>
                    {c.correo}
                    <br />
                    <span className="erp-nota">{c.telefono}</span>
                  </td>
                  <td>{c.interes}</td>
                  <td>{c.origen}</td>
                  <td className="num">{formatoMXN(c.valorEstimado)}</td>
                  <td>{fechaMedia(c.ultimoContacto)}</td>
                  <td>
                    <select
                      className={`erp-select-badge ${claseEtapa(c.etapa)}`}
                      value={c.etapa}
                      aria-label={`Etapa de ${c.nombre}`}
                      onChange={(e) => mover(c.id, e.target.value as EtapaPipeline)}
                    >
                      {ETAPAS.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={7} className="erp-vacio">
                    No se encontraron contactos con esos criterios. Prueba con otra búsqueda o quita los filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="erp-card">
        <h2>Datos de demostración</h2>
        <p className="erp-nota">Los cambios se guardan solo en este navegador. Puedes volver al estado inicial cuando quieras.</p>
        <button className="erp-btn" onClick={restablecer}>
          Restablecer contactos de ejemplo
        </button>
      </section>
    </>
  );
}
