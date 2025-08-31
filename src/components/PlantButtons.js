import React from "react";

const PlantButtons = ({ plants, onWaterPlant, onRemovePlant, onGiveSunlight }) => {
  return (
    <div>
      <h2>🌿 Plant Actions</h2>
      {plants.length === 0 && <p>No plants to interact with yet.</p>}
      {plants.map((plant, index) => (
        <div
          key={index}
          style={{
            marginBottom: "16px",
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            background: "#f9f9f9",
            boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          {/* Plant Name */}
          <h3
            style={{
              fontSize: "1.2rem",
              fontWeight: "bold",
              marginBottom: "8px",
              color: "#2e7d32",
            }}
          >
            {plant.name}
          </h3>

          {/* Action Buttons */}
          <div style={{ marginBottom: "10px" }}>
            <button
              className="plant-action-btn water"
              onClick={() => onWaterPlant(plant.name)}
            >
              💧 Water
            </button>
            <button
              className="plant-action-btn sunlight"
              onClick={() => onGiveSunlight(plant.name)}
            >
              ☀️ Sunlight
            </button>
            <button
              className="plant-action-btn remove"
              onClick={() => onRemovePlant(plant.name)}
            >
              🗑️ Remove
            </button>
          </div>

          {/* Care Diary */}
          <div
            style={{
              fontSize: "0.9rem",
              color: "#555",
              background: "#fff",
              padding: "6px 10px",
              borderRadius: "6px",
              border: "1px solid #eee",
              maxHeight: "80px",
              overflowY: "auto",
            }}
          >
            <strong>Care Diary:</strong>
            {plant.log && plant.log.length > 0 ? (
              <ul style={{ margin: "6px 0", paddingLeft: "16px" }}>
                {plant.log.map((entry, i) => (
                  <li key={i}>{entry}</li>
                ))}
              </ul>
            ) : (
              <p style={{ margin: "4px 0" }}>No care history yet.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlantButtons;