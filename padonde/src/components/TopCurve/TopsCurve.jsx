import React from "react";
import "./TopCurve.css";

export default function TopCurve({ color = "#0d2949", height = 120 }) {
  return (
    <div
      className="top-curve"
      style={{
        backgroundColor: color,
        height: `${height}px`,
      }}
    ></div>
  );
}
