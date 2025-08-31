import React, { useState } from "react";

const PlantForm = ({ onAddPlant }) => {
  const [plantName, setPlantName] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    // Validation: only letters, spaces, and hyphens
    if (/^[a-zA-Z\s-]*$/.test(value)) {
      setPlantName(value);
      setError("");
    } else {
      setError("Plant names can only include letters, spaces, or hyphens.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const sanitizedValue = plantName.trim();
    if (!sanitizedValue) {
      setError("Please enter a plant name.");
      return;
    }
    onAddPlant(sanitizedValue);
    setPlantName("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter plant name: e.g. Sunny"
          value={plantName}
          onChange={handleChange}
        />
        <button type="submit">Add Plant</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default PlantForm;