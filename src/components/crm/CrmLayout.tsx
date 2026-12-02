import { NavLink, Link, Routes, Route, Navigate } from "react-router-dom";
import { CrmProvider, useCrm } from "./CrmContext";
import Resumen from "./Resumen";
import Pipeline from "./Pipeline";
import Contactos from "./Contactos";
import "../erp/erp.css"; // mismos estilos base que el ERP
import "./crm.css";

const enlaces = [
  { to: "/crm/resumen", etiqueta: "Resumen", icono: "▦" },
  { to: "/crm/pipeline", etiqueta: "Pipeline", icono: "☰" },
  { to: "/crm/contactos", etiqueta: "Anunciantes", icono: "☺" },
];

function Contenido() {
  const { toast } = useCrm();
  return (
    <div className="erp">
      <a className="erp-skip" href="#crm-main">
        Saltar al contenido
      </a>

      <aside className="erp-sidebar" aria-label="Navegación del CRM">
        <div className="erp-marca">
          <span className="erp-marca-titulo">Tuxpan Alta Gama</span>
          <span className="erp-marca-sub">Panel CRM</span>
        </div>

        <nav>
          {enlaces.map((e) => (
            <NavLink
              key={e.to}
              to={e.to}
              className={({ isActive }) => "erp-nav" + (isActive ? " activo" : "")}
            >
              <span aria-hidden="true" className="erp-nav-icono">
                {e.icono}
              </span>
              {e.etiqueta}
            </NavLink>
          ))}
        </nav>

        <Link to="/erp" className="erp-nav erp-nav-crm">
          <span aria-hidden="true" className="erp-nav-icono">
            ◈
          </span>
          Ir al ERP
        </Link>

        <Link to="/" className="erp-volver">
          ← Volver al sitio
        </Link>
      </aside>

      <div className="erp-cuerpo">
        <header className="erp-header">
          <span className="erp-eyebrow">Gestión comercial · Edición Veracruz</span>
          <div className="erp-usuario" aria-label="Usuario de demostración">
            <span className="erp-avatar" aria-hidden="true">
              AD
            </span>
            Administrador
          </div>
        </header>

        <main id="crm-main" className="erp-main" tabIndex={-1}>
          <Routes>
            <Route index element={<Navigate to="/crm/resumen" replace />} />
            <Route path="resumen" element={<Resumen />} />
            <Route path="pipeline" element={<Pipeline />} />
            <Route path="contactos" element={<Contactos />} />
            <Route path="*" element={<Navigate to="/crm/resumen" replace />} />
          </Routes>
        </main>
      </div>

      <div className="erp-toast-zona" role="status" aria-live="polite">
        {toast && <div className={`erp-toast ${toast.tipo}`}>{toast.mensaje}</div>}
      </div>
    </div>
  );
}

export default function CrmLayout() {
  return (
    <CrmProvider>
      <Contenido />
    </CrmProvider>
  );
}
