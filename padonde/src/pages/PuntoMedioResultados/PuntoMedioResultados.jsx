import React from "react";
import { useNavigate } from "react-router-dom";
import "./PuntoMedioResultados.css";
import TopCurve from "../../components/TopCurve/TopsCurve";

export default function PuntoMedioResultados() {
  const navigate = useNavigate();

  const raw = localStorage.getItem("puntoMedioData");
  const data = raw ? JSON.parse(raw) : null;

  if (!data) {
    return <p style={{ padding: 20 }}>No hay datos. Regresa a Punto Medio.</p>;
  }

  const { coordsMid, locations } = data;

  return (
    <div className="pmr-container">
      <div className="pmr-top-wrapper">
        <TopCurve color="#0d2949" height={180} />
        <button className="detalle-back-btn" onClick={() => navigate(-1)}>←</button>
        <h2 className="pmr-title">PUNTO<br />MEDIO</h2>
      </div>

      <div className="pmr-header-row">
        <p className="pmr-tip">Presiona el logo del lugar para ver el sitio</p>
        <button className="pmr-plan-btn" onClick={() => navigate("/punto-medio")}>
          Cambiar plan ⟳
        </button>
      </div>

      <div className="pmr-map-box">
        <img src="/images/mapaEjemplo.png" className="pmr-map" alt="Mapa" />
      </div>

      <div className="pmr-direcciones">
        {locations.map((loc, i) => (
          <div key={i} className="pmr-dir-item">
            <p>{loc.display_name}</p>
            <span className="pmr-icon">📍</span>
          </div>
        ))}
      </div>
    </div>
  );
}
