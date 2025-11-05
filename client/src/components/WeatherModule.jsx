import { useEffect, useState } from "react";
import axios from "axios";
import { Thermometer, MapPin } from "lucide-react";

export default function WeatherModule() {
  const [city, setCity] = useState("London");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get("https://infohub-challenge-6mlj.onrender.com/api/weather");

      setData(res.data);
    } catch {
      setError("Could not fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center text-gray-100 border border-slate-700">
      <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center gap-2">
        <MapPin className="text-blue-400" />
        Weather Info
      </h2>

      {loading && <p className="text-blue-300 animate-pulse">Loading...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {data && (
        <div className="mt-2">
          <p className="text-lg mb-2 font-medium">
            City: <span className="text-blue-300">{data.city}</span>
          </p>
          <p className="flex items-center justify-center gap-2 text-xl font-bold">
            <Thermometer className="text-red-400" /> {data.temp}°C
          </p>
          <p className="capitalize text-gray-300 mt-1">
            {data.condition}
          </p>
        </div>
      )}
    </div>
  );
}
