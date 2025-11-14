import React from "react";
import "./Home.css";

import Logo from "../../components/Logo/Logo";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryCard from "../../components/CategoryCard/CategoryCard";

export default function Home() {
  return (
    <div className="main-container">

      <Logo />
      <SearchBar />

      <hr className="divider" />

      <CategoryCard
        title="TENDENCIAS"
        image="/images/imagenTendencias.png"
        description="Encuentra aquí todas las Tendencias de la semana"
      />

      <CategoryCard
        title="RESTAURANTES"
        image="/images/imagenRestaurantes.png"
        description="Encuentra aquí todos los Restaurantes recomendados"
      />

      <CategoryCard
        title="RUMBA / BARES"
        image="/images/imagenRumba.png"
        description="Encuentra aquí los sitios de Rumba/Bares recomendados"
      />

      <CategoryCard
        title="CULTURA"
        image="/images/imagenCultura.png"
        description="Encuentra aquí los sitios más destacados en la Cultura"
      />

      <CategoryCard
        title="AIRE LIBRE"
        image="/images/imagenAireLibre.png"
        description="Encuentra aquí todos los parques/sitios recomendados al Aire Libre"
      />

    </div>
  );
}
