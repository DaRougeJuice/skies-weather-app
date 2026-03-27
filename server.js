const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Your OpenWeatherMap API key — replace this with your own
const OWM_API_KEY = process.env.OWM_API_KEY || "YOUR_API_KEY_HERE";

app.use(express.static(path.join(__dirname, "public")));

// Proxy endpoint: /api/weather?city=Manila
app.get("/api/weather", async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: "City is required." });

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OWM_API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      return res.status(data.cod).json({ error: data.message });
    }

    res.json({
      city: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      wind: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      condition: data.weather[0].main,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch weather data." });
  }
});

app.listen(PORT, () => {
  console.log(`Weather app running at http://localhost:${PORT}`);
});
