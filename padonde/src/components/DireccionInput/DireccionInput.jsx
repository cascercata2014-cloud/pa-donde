import React from "react";
import "./DireccionInput.css";

const DireccionInput = ({ label, placeholder }) => {
  return (
    <div className="direccionInput-container">
      <label className="direccionInput-label">{label}</label>
      <input
        type="text"
        className="direccionInput-field"
        placeholder={placeholder}
      />
    </div>
  );
};

export default DireccionInput;
