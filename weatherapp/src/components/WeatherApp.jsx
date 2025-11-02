import React, { useState } from "react";
import axios from "axios";
import "./WeatherApp.css";

const WeatherApp = () => {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setError("");
      const response = await axios.get(
        `http://api.weatherapi.com/v1/current.json?key=7231699531bd4134b48212608250111&q=${city}&aqi=yes`
      );
      setWeather(response.data);
    } catch (err) {
      setError("City not found. Try again!");
      setWeather(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="weather-container">
      <h1 className="title">Weather App</h1>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.location.name}, {weather.location.country}</h2>
          <img
            src={`https:${weather.current.condition.icon}`}
            alt="weather icon"
            className="weather-icon"
          />
          <h3>{weather.current.condition.text}</h3>
          <h1>{weather.current.temp_c}°C</h1>
          <p>Feels like: {weather.current.feelslike_c}°C</p>
          <div className="details">
            <p>Humidity: {weather.current.humidity}%</p>
            <p>Wind: {weather.current.wind_kph} kph</p>
            <p>Pressure: {weather.current.pressure_mb} mb</p>
            <p>Air Quality Index: {weather.current.air_quality["us-epa-index"]}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
