import { NavLink, Link, Routes, Route, Navigate } from "react-router-dom";
import { ErpProvider, useErp } from "./ErpContext";
import Dashboard from "./Dashboard";
import Inventario from "./Inventario";
import Clientes from "./Clientes";
import Finanzas from "./Finanzas";
import Reportes from "./Reportes";
import "./erp.css";

const enlaces = [
  { to: "/erp/dashboard", etiqueta: "Dashboard", icono: "▦" },
  { to: "/erp/inventario", etiqueta: "Inventario", icono: "⌂" },
  { to: "/erp/clientes", etiqueta: "Clientes", icono: "☺" },
  { to: "/erp/finanzas", etiqueta: "Finanzas", icono: "$" },
  { to: "/erp/reportes", etiqueta: "Reportes", icono: "☰" },
];

function Contenido() {
  const { toast } = useErp();
  return (
    <div className="erp">
      <a className="erp-skip" href="#erp-main">
        Saltar al contenido
      </a>

      <aside className="erp-sidebar" aria-label="Navegación del ERP">
        <div className="erp-marca">
          <span className="erp-marca-titulo">Tuxpan Alta Gama</span>
          <span className="erp-marca-sub">Panel ERP</span>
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

        <Link to="/crm" className="erp-nav erp-nav-crm">
          <span aria-hidden="true" className="erp-nav-icono">
            ◈
          </span>
          Ir al CRM
        </Link>

        <Link to="/" className="erp-volver">
          ← Volver al sitio
        </Link>
      </aside>

      <div className="erp-cuerpo">
        <header className="erp-header">
          <span className="erp-eyebrow">Gestión patrimonial · Edición Veracruz</span>
          <div className="erp-usuario" aria-label="Usuario de demostración">
            <span className="erp-avatar" aria-hidden="true">
              AD
            </span>
            Administrador
          </div>
        </header>

        <main id="erp-main" className="erp-main" tabIndex={-1}>
          <Routes>
            <Route index element={<Navigate to="/erp/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="inventario" element={<Inventario />} />
            <Route path="clientes" element={<Clientes />} />
            <Route path="finanzas" element={<Finanzas />} />
            <Route path="reportes" element={<Reportes />} />
            <Route path="*" element={<Navigate to="/erp/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      <div className="erp-toast-zona" role="status" aria-live="polite">
        {toast && <div className={`erp-toast ${toast.tipo}`}>{toast.mensaje}</div>}
      </div>
    </div>
  );
}

export default function ErpLayout() {
  return (
    <ErpProvider>
      <Contenido />
    </ErpProvider>
  );
}
