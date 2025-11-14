import React from "react";
import "./AdressInput.css";

export default function AddressInput({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      className="address-input"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}
