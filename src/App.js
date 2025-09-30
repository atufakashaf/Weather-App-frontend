import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "767407496770f4813a91d4311b7cebce"; // <- replace with your OpenWeatherMap key

  const getWeather = async () => {
  if (!city) return;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data); // <-- Add this line to see the API response
    setWeather(data);
  } catch (error) {
    console.log("Error fetching weather:", error);
  }
};
  return (
    <div 
     style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f0f8ff",
    padding: "20px"
  }}
>
      <h1>Weather App</h1>
      <input
        type="text"
  placeholder="Enter city"
  value={city}
  onChange={(e) => setCity(e.target.value)}
  style={{
    padding: "10px",
    width: "200px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginRight: "10px"
  }}
/>
      
     <button 
     onClick={() => { console.log("Button clicked"); getWeather(); }}
  style={{
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer"
  }}
>
  Get Weather
</button>
      {weather && weather.main ? (
        <div 
        style={{
    marginTop: "20px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#e0f7fa",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    width: "250px",
    textAlign: "center"
  }}
>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Humidity: {weather.main.humidity} %</p>
          <p>Condition: {weather.weather[0].description}</p>
        </div>
      ) : null}
    </div>
  );
}

export default App;