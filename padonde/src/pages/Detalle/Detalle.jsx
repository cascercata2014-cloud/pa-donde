import React, { useState } from "react";
import "./Detalle.css";
import TopCurve from "../../components/TopCurve/TopsCurve";

export default function Detalle() {
  const [selectedOption, setSelectedOption] = useState(null);

  const toggleOption = (option) => {
    setSelectedOption(selectedOption === option ? null : option);
  };

  return (
    <div className="detalle-container">

      {/* Top curve */}
      <div className="detalle-top-wrapper">
        <TopCurve color="#0d2949" height={180} />
        <button className="detalle-back-btn">←</button>

        <h2 className="detalle-top-title">
          CHRONOS <br /> FANTASY
        </h2>
      </div>
{/* Imagen del sitio */}
<div className="detalle-site-image-container">
  <img
    src="/images/imagenBusqueda2.png" 
    alt="Chronos Fantasy"
    className="detalle-site-image"
  />
</div>

{/* Descripción del sitio */}
<p className="detalle-description-text">
  Chronos Fantasy es un centro de experiencias inmersivas donde los visitantes
  pueden disfrutar de mundos de realidad virtual, juegos interactivos y entornos 
  fantásticos diseñados para despertar la imaginación. Un espacio moderno, 
  perfecto para grupos de amigos, familias y amantes de la tecnología.
</p>

      {/* Botón ubicación */}
{/* Título de ubicación con icono */}
<div className="detalle-ubicacion-title">
  <span className="detalle-icon">
    <img src="/images/ubi.png" alt="Ubicación" />
  </span>
  <p>Ubicación</p>
</div>


      {/* Mapa real */}
{/* Mapa real */}
<div className="detalle-map-container">
  <iframe
    className="real-map"
    src="https://www.openstreetmap.org/export/embed.html?bbox=-74.083%2C4.60%2C-74.06%2C4.63&layer=mapnik&marker=4.612%2C-74.072"
  ></iframe>

  <button
    className="detalle-map-btn"
    onClick={() => {
      window.open("https://www.google.com/maps/search/?api=1&query=4.612,-74.072", "_blank");
    }}
  >
    Abrir ubicación en Maps
  </button>
</div>



      {/* Opciones con info debajo */}
      <div className="detalle-options">

        {/* OPCIÓN PRECIOS */}
        <div className="detalle-option-wrapper">
          <div className="detalle-option" onClick={() => toggleOption("precios")}>
            <span className="detalle-icon">
              <img src="/images/imagenCosto.png" alt="Precios" />
            </span>
            <p>Precios</p>
          </div>

          {selectedOption === "precios" && (
            <div className="detalle-info-box">
              <h3>Precios</h3>
              <p>Entrada: $15.000</p>
              <p>Experiencia VR: $30.000</p>
              <p>Promo pareja: $50.000</p>
            </div>
          )}
        </div>

        {/* OPCIÓN CONTACTO */}
        <div className="detalle-option-wrapper">
          <div className="detalle-option" onClick={() => toggleOption("contacto")}>
            <span className="detalle-icon">
              <img src="/images/imagenContacto.png" alt="Contacto" />
            </span>
            <p>Contacto</p>
          </div>

          {selectedOption === "contacto" && (
            <div className="detalle-info-box">
              <h3>Contacto</h3>
              <p>Teléfono: 310 555 1234</p>
              <p>Instagram: @chronosfantasy</p>
              <p>Dirección: Calle 45 # 12 - 08</p>
            </div>
          )}
        </div>

        {/* OPCIÓN HORARIOS */}
        <div className="detalle-option-wrapper">
          <div className="detalle-option" onClick={() => toggleOption("horarios")}>
            <span className="detalle-icon">
              <img src="/images/imagenHorario.png" alt="Horarios" />
            </span>
            <p>Horarios</p>
          </div>

          {selectedOption === "horarios" && (
            <div className="detalle-info-box">
              <h3>Horarios</h3>
              <p>Lunes a Viernes: 10:00 AM - 9:00 PM</p>
              <p>Sábado: 10:00 AM - 11:00 PM</p>
              <p>Domingo: 11:00 AM - 8:00 PM</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
