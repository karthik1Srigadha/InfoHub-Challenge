import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
const PORT = 3001;


app.get("/api/weather", async (req, res) => {
  try {
    const city = "London";
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const { data } = await axios.get(url);
    res.json({
      city: data.name,
      temp: data.main.temp,
      condition: data.weather[0].description,
    });
  } catch (err) {
    res.status(500).json({ error: "Could not fetch weather data." });
  }
});

app.get("/api/currency", async (req, res) => {
  const { amount = 1 } = req.query;
  try {
    const { data } = await axios.get("https://open.er-api.com/v6/latest/INR");
    const usd = (amount * data.rates.USD).toFixed(2);
    const eur = (amount * data.rates.EUR).toFixed(2);
    res.json({ usd, eur });
  } catch {
    res.status(500).json({ error: "Currency conversion failed." });
  }
});


app.get("/api/quote", async (req, res) => {
  try {
    const { data } = await axios.get("https://api.quotable.io/random");

    // Ensure the response contains data
    if (!data || !data.content) {
      return res.status(500).json({ error: "Invalid response from quote API" });
    }

    // Send proper JSON
    res.json({
      quote: data.content,
      author: data.author || "Unknown",
    });
  } catch (error) {
    console.error("❌ Quote API Error:", error.message);

    // Fallback quotes (in case external API fails)
    const fallbackQuotes = [
      { quote: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
      { quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
      { quote: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    ];

    const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    res.json(random);
  }
});


app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
