// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import PuntoMedio from "./pages/PuntoMedio/PuntoMedio";
import PuntoMedioResultados from "./pages/PuntoMedioResultados/PuntoMedioResultados";
import Detalle from "./pages/Detalle/Detalle";
import Perfil from "./pages/Perfil/Perfil";
import Resultados from "./pages/Resultados/Resultados";

import BottomNav from "./components/BottomNav/BottomNav"; // <- asegurarte que el archivo exista
import FloatingButtons from "./components/FloatingButtons/FloatingButtons";

import "./App.css";

export default function App() {
  const [floatingOpen, setFloatingOpen] = useState(false);

  const handleMenuClick = () => {
    setFloatingOpen((prev) => !prev);
  };

  return (
    <BrowserRouter>
      {/* Menú flotante */}
      <FloatingButtons
        open={floatingOpen}
        onClose={() => setFloatingOpen(false)}
        onPromos={() => alert("Función no disponible actualmente")}
        onDosPorUno={() => alert("Función no disponible actualmente")}
        onPuntoMedio={() => (window.location.href = "/punto-medio")}
      />

      {/* RUTAS */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/punto-medio" element={<PuntoMedio />} />
        <Route path="/punto-medio/resultados" element={<PuntoMedioResultados />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/detalle" element={<Detalle />} />
        <Route path="/resultados" element={<Resultados />} />

        {/* PANTALLAS SIN IMPLEMENTAR */}
        <Route
          path="/coming-soon"
          element={<p style={{ padding: 20 }}>Función no disponible actualmente</p>}
        />
      </Routes>

      {/* BARRA INFERIOR */}
      <BottomNav onMenuClick={handleMenuClick} />
    </BrowserRouter>
  );
}
