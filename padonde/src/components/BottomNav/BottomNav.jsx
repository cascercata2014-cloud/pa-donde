// src/components/BottomNav/BottomNav.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./BottonNav.css";   // 🟢 CSS con N

export default function BottomNav({ onMenuClick }) {
  const navigate = useNavigate();

  return (
    <div className="bottom-nav">
      {/* Botón menú */}
      <button className="nav-item" onClick={onMenuClick}>
        <img src="/images/opcion.png" alt="Menu" className="nav-icon" />
      </button>

      {/* Botón Home */}
      <button className="nav-item" onClick={() => navigate("/")}>
        <img src="/images/casa.png" alt="Home" className="nav-icon" />
      </button>

      {/* Botón Perfil */}
      <button className="nav-item" onClick={() => navigate("/perfil")}>
        <img src="/images/perfil.png" alt="Profile" className="nav-icon" />
      </button>
    </div>
  );
}
