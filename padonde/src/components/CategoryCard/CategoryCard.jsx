import React from "react";
import { useNavigate } from "react-router-dom";
import "./CategoryCard.css";

export default function CategoryCard({ title, image, description }) {
  const navigate = useNavigate();

  return (
    <section className="card">
      <div className="card-title">{title}</div>

      <div className="card-content">
        <img src={image} alt={title} />

        <div className="card-info-box">
          <p>{description}</p>

          {/* ⭐ Aquí agregamos la navegación */}
          <button 
            className="btn"
            onClick={() => navigate("/detalle")}
          >
            VER &gt;
          </button>
        </div>
      </div>
    </section>
  );
}
