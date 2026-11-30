import { Link } from "react-router-dom";

export default function CrmLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#F7F4EF", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", margin: 0 }}>CRM</h1>
        <p style={{ color: "#4a4a4a" }}>Aquí construiremos el CRM de Tuxpan Alta Gama.</p>
        <Link to="/erp/dashboard" style={{ color: "#8a6a1f", fontWeight: 600 }}>← Volver al ERP</Link>
      </div>
    </div>
  );
}
