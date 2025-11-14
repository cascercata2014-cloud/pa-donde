import React from "react";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import Logo from "../../components/Logo/Logo";
import "./Resultados.css";

export default function Resultados() {
  return (
    <div className="resultados-container">

      <Logo />
      <SearchBar />

      <h2 className="resultados-title">Resultados de búsqueda</h2>

      <div className="resultados-list">

        <CategoryCard
          title="Restaurante Ejemplo"
          image="/images/imagenBusqueda1.png"
          description="A 3km • Zona G"
        />

        <CategoryCard
          title="Mundo Gamers 80s Restaurante"
          image="/images/imagenBusqueda2.png"
          description="A 1km • Chapinero"
        />

        <CategoryCard
          title="Bar Nocturno"
          image="/images/imagenBusqueda3.png"
          description="A 2km • Zona Rosa"
        />

        <CategoryCard
          title="Game pub"
          image="/images/imagenBusqueda4.png"
          description="A 4km • Zona Rosa"
        />

      </div>

    </div>
  );
}
