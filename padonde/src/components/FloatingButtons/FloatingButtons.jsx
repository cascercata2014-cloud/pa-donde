import React from "react";
import "./FloatingButtons.css";

export default function FloatingButtons({ open, onClose, onPromos, onDosPorUno, onPuntoMedio }) {
  return (
    <>
      {/* Fondo oscuro */}
      <div 
        className={`fb-overlay ${open ? "show" : ""}`} 
        onClick={onClose}
      />

      {/* Panel transparente */}
      <div className={`fb-panel ${open ? "open" : ""}`}>

        <div className="fb-options">

          <button className="fb-item" onClick={onPromos}>
            <div className="fb-circle">
              <img src="/images/promos.png" alt="Promos" />
            </div>
            <span className="fb-label">Promociones</span>
          </button>

          <button className="fb-item" onClick={onDosPorUno}>
            <div className="fb-circle">
              <img src="/images/2x1.png" alt="2x1" />
            </div>
            <span className="fb-label">2 x 1</span>
          </button>

          <button className="fb-item" onClick={onPuntoMedio}>
            <div className="fb-circle">
              <img src="/images/puntoMedio.png" alt="Punto medio" />
            </div>
            <span className="fb-label">Punto medio</span>
          </button>

        </div>
      </div>
    </>
  );
}
