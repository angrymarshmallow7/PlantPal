import React, { useState } from "react";
import PlantForm from "./components/PlantForm";
import PlantButtons from "./components/PlantButtons";
import PlantGraphic from "./components/PlantGraphic";
import "./App.css";

function App() {
  const [plants, setPlants] = useState([]);
  const [growPlant, setGrowPlant] = useState(null); // plant to animate

  // Helper to get formatted timestamp
  const getTimeStamp = () => {
    const now = new Date();
    return now.toLocaleString(); // e.g., "8/20/2025, 6:30:00 PM"
  };

  // Add a new plant
  const addPlant = (plantName) => {
    setPlants([
      ...plants,
      { name: plantName, sunlight: 0, log: [`Added on ${getTimeStamp()}`] },
    ]);
  };

  // Water a plant
  const waterPlant = (plantName) => {
    setGrowPlant(plantName);
    setPlants((prevPlants) =>
      prevPlants.map((plant) =>
        plant.name === plantName
          ? {
              ...plant,
              log: [...plant.log, `Watered on ${getTimeStamp()}`],
            }
          : plant
      )
    );
  };

  // Give sunlight
  const giveSunlight = (plantName) => {
    setPlants((prevPlants) =>
      prevPlants.map((plant) =>
        plant.name === plantName
          ? {
              ...plant,
              sunlight: Math.min(plant.sunlight + 1, 5),
              log: [...plant.log, `Received sunlight on ${getTimeStamp()}`],
            }
          : plant
      )
    );
    setGrowPlant(plantName);
  };

  // Remove plant
  const removePlant = (plantName) => {
    setPlants(plants.filter((plant) => plant.name !== plantName));
  };

  return (
    <div className="App">
      <h1 className="app-title">PlantPal 🌱</h1>
      <PlantForm onAddPlant={addPlant} />
      <PlantButtons
        plants={plants}
        onWaterPlant={waterPlant}
        onRemovePlant={removePlant}
        onGiveSunlight={giveSunlight}
      />
      <PlantGraphic
        plants={plants}
        growPlant={growPlant}
        setGrowPlant={setGrowPlant}
      />
    </div>
  );
}

export default App;