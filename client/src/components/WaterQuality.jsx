import React, { useState } from "react";

function WaterQualityForm() {
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [waterData, setWaterData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/get-water-quality", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ location, area }),
      });
      const data = await response.json();
      setWaterData(data);
    } catch (error) {
      console.error("Error fetching water quality:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter City"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Area (optional)"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <button type="submit">Check Water Quality</button>
      </form>

      {waterData && (
        <div>
          <h3>Water Quality Info</h3>
          <p>pH: {waterData.pH}</p>
          <p>Hardness: {waterData.hardness}</p>
          <p>Chlorine: {waterData.chlorine}</p>
        </div>
      )}
    </div>
  );
}

export default WaterQualityForm;