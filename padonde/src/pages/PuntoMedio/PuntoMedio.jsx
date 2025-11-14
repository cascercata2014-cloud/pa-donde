import React, { useState } from "react";
import { useNavigate } from "react-router-dom";   // ⭐ Importante
import "./PuntoMedio.css";

import TopCurve from "../../components/TopCurve/TopsCurve";
import AddressInput from "../../components/AdressInput/AdressInput";

export default function PuntoMedio() {
  const [dir1, setDir1] = useState("");
  const [dir2, setDir2] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // ⭐ Para redirigir

  // === NORMALIZACIÓN ROBUSTA DE DIRECCIONES (Bogotá-friendly) ===
  function normalizeAddress(address) {
    if (!address || typeof address !== "string") return "";

    return address
      .toLowerCase()
      .replace(/\bcll\b/g, "calle")
      .replace(/\bcl\b/g, "calle")
      .replace(/\bcalle\b/g, "calle")
      .replace(/\bkr\b/g, "carrera")
      .replace(/\bkra\b/g, "carrera")
      .replace(/\bcra\b/g, "carrera")
      .replace(/\bcr\b/g, "carrera")
      .replace(/\bcarrera\b/g, "carrera")
      .replace(/\bav\b/g, "avenida")
      .replace(/\bav\.\b/g, "avenida")
      .replace(/\bavenida\b/g, "avenida")
      .replace(/\bdg\b/g, "diagonal")
      .replace(/\bdiag\b/g, "diagonal")
      .replace(/\bdiagonal\b/g, "diagonal")
      .replace(/\btv\b/g, "transversal")
      .replace(/\btvl\b/g, "transversal")
      .replace(/\btransv\b/g, "transversal")
      .replace(/\btransversal\b/g, "transversal")
      .replace(/\bno\.?\b/g, "")
      .replace(/\bnº\b/g, "")
      .replace(/\bnro\b/g, "")
      .replace(/\bnum\b/g, "")
      .replace(/[,#]/g, " ")
      .replace(/\./g, " ")
      .replace(/\s\s+/g, " ")
      .trim();
  }

  // === GEOCODER con 3 intentos (Bogotá → Colombia → crudo) ===
  async function geocode(address) {
    const fixed = normalizeAddress(address);
    if (!fixed) return null;

    const attempts = [
      `${fixed}, Bogotá, Colombia`,
      `${fixed}, Colombia`,
      fixed,
    ];

    for (const q of attempts) {
      const url =
        "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=1&q=" +
        encodeURIComponent(q);

      try {
        const res = await fetch(url, {
          headers: {
            "Accept-Language": "es",
            "User-Agent": "padonde-app/1.0",
          },
        });

        if (!res.ok) continue;

        const data = await res.json();
        if (data && data.length > 0) {
          const { lat, lon, display_name } = data[0];
          return {
            lat: parseFloat(lat),
            lon: parseFloat(lon),
            display_name,
            queryUsed: q,
          };
        }
      } catch (err) {
        continue;
      }
    }

    return null;
  }

  // === BOTÓN BUSCAR - EXPLICADO 👇 ===
  const handleBuscar = async () => {
    setError("");

    if (!dir1.trim() || !dir2.trim()) {
      setError("Por favor ingresa ambas direcciones.");
      return;
    }

    try {
      const g1 = await geocode(dir1);
      const g2 = await geocode(dir2);

      if (!g1 || !g2) {
        setError(
          "No se pudo encontrar una o ambas direcciones. Revisa y vuelve a intentar."
        );
        return;
      }

      const midLat = (g1.lat + g2.lat) / 2;
      const midLon = (g1.lon + g2.lon) / 2;

      const payload = {
        coordsMid: { lat: midLat, lon: midLon },
        locations: [g1, g2],
      };

      // ⭐ Guardamos los datos para que otra pantalla pueda leerlos
      localStorage.setItem("puntoMedioData", JSON.stringify(payload));

      // ⭐ Redirigir a la pantalla de resultados
      navigate("/punto-medio/resultados");

    } catch (err) {
      console.error("Error:", err);
      setError("Error al obtener las direcciones. Intenta más tarde.");
    }
  };

  return (
    <div className="pm-container">
      <div className="pm-top-wrapper">
        <TopCurve color="#0d2949" height={180} />
<button className="detalle-back-btn" onClick={() => navigate(-1)}>←</button>

        <h2 className="pm-title">PUNTO<br />MEDIO</h2>
      </div>

      <p className="pm-description">
        En esta parte de la app podrás planear el encuentro perfecto con tus amigos...
      </p>

      <div className="pm-inputs">
        <AddressInput
          placeholder="Dirección 1"
          value={dir1}
          onChange={(e) => setDir1(e.target.value)}
        />
        <AddressInput
          placeholder="Dirección 2"
          value={dir2}
          onChange={(e) => setDir2(e.target.value)}
        />
      </div>

      {error && <p className="pm-error">{error}</p>}

      <div className="pm-add-more">
        <button className="pm-add-btn">+</button>
      </div>

      <button className="pm-search-btn" onClick={handleBuscar}>
        BUSCAR
      </button>
    </div>
  );
}
