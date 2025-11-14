import React from "react";
import "./Perfil.css";

import Logo from "../../components/Logo/Logo";

export default function Perfil() {
  return (
    <div className="perfil-container">

      <Logo />

      <h2 className="perfil-title">Mi Perfil</h2>

      {/* Tarjeta del usuario */}
      <div className="perfil-card">
        <img
          src="/images/user.png"
          alt="Usuario"
          className="perfil-avatar"
        />

        <h3 className="perfil-name">Nombre del Usuario</h3>
        <p className="perfil-email">correo@ejemplo.com</p>

        <button className="perfil-btn">Editar Perfil</button>
      </div>

      {/* Sección de botones estilo PDF */}
      <div className="perfil-section">

        <button className="perfil-row">
          <img src="/images/ubi.png" className="perfil-row-icon"  alt=""/>
          <span>Mi Ubicación y Mapa Interactivo</span>
        </button>

        <button className="perfil-row">
          <img src="/images/fav.png" className="perfil-row-icon" alt="" />
          <span>Me Gusta</span>
        </button>

        <button className="perfil-row">
          <img src="/images/hist.png" className="perfil-row-icon" alt=""/>
          <span>Historial</span>
        </button>

        <button className="perfil-row">
          <img src="/images/guarda.png" className="perfil-row-icon" alt="" />
          <span>Guardados</span>
        </button>

        <button className="perfil-row">
          <img src="/images/resenas.png" className="perfil-row-icon" alt=""/>
          <span>Reseñas</span>
        </button>

        <button className="perfil-row">
          <img src="/images/amigo.png" className="perfil-row-icon" alt=""/>
          <span>Mis Amigos y Grupos</span>
        </button>

        <button className="perfil-row">
          <img src="/images/transpo.png" className="perfil-row-icon"alt="" />
          <span>Mi Transporte Preferido</span>
        </button>

      </div>

      {/* Sección inferior */}
      <div className="perfil-section bottom">
        <button className="perfil-row logout">
          <img src="/images/logout.png" className="perfil-row-icon" alt="" />
          <span>Cerrar Sesión</span>
        </button>
      </div>

    </div>
  );
}
