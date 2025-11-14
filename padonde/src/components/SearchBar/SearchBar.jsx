import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;

    // Guardar búsqueda si quieres
    localStorage.setItem("busqueda", query);

    // Redirigir a la página de resultados
    navigate("/resultados");
  };

  return (
    <div className="search-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="¿A dónde deseas ir hoy?"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="search-btn" onClick={handleSearch}>
          <img
            src="/images/imagenIconoBusqueda.png"
            alt="Buscar"
            className="iconobusqueda"
          />
        </button>
      </div>
    </div>
  );
}
