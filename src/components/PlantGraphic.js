import React, { useEffect, useState } from "react";
import "./PlantGraphic.css";

const PlantGraphic = ({ plants, growPlant, setGrowPlant }) => {
  const [animate, setAnimate] = useState(null);

  useEffect(() => {
    if (growPlant) {
      setAnimate(growPlant);
      const timer = setTimeout(() => {
        setAnimate(null);
        setGrowPlant(null);
      }, 1500); // animation duration
      return () => clearTimeout(timer);
    }
  }, [growPlant, setGrowPlant]);

  // Stem & leaf color changes with sunlight
  const getPlantColor = (sunlight) => {
    switch (sunlight) {
      case 0: return "#0b310dff"; // dark green
      case 1: return "#114e14ff";
      case 2: return "#1b631eff";
      case 3: return "#28802dff";
      case 4: return "#399c3cff";
      case 5: return "#55bf35ff"; // light green
      default: return "#2e7d32";
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>🌿 Plant Graphics</h2>
      {plants.length === 0 && <p>No plants to display.</p>}
      <div className="plant-graphic-container">
        {plants.map((plant, index) => (
          <div
            key={index}
            className={`plant-card ${animate === plant.name ? "grow" : ""}`}
            style={{ padding: "20px" }}
          >
            {/* Watering Pot Animation */}
            {animate === plant.name && (
              <div className="watering-pot">
                💧
              </div>
            )}

            {/* Plant SVG */}
            <svg
              width="80"
              height="120"
              viewBox="0 0 80 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Stem */}
              <rect
                x="38"
                y="40"
                width="4"
                height="60"
                fill={getPlantColor(plant.sunlight)}
              />

              {/* Leaves */}
              <ellipse
                cx="30"
                cy="60"
                rx="15"
                ry="8"
                fill={getPlantColor(plant.sunlight)}
              />
              <ellipse
                cx="50"
                cy="75"
                rx="15"
                ry="8"
                fill={getPlantColor(plant.sunlight)}
              />
              <ellipse
                cx="30"
                cy="90"
                rx="15"
                ry="8"
                fill={getPlantColor(plant.sunlight)}
              />

              {/* Flower appears at max sunlight */}
              {plant.sunlight === 5 && (
                <circle cx="40" cy="30" r="12" fill="#ffeb3b" />
              )}
            </svg>

            <p style={{ color: "black", fontWeight: "bold" }}>{plant.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlantGraphic;