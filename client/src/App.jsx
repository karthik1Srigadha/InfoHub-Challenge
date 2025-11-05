import { useState } from "react";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";
import { CloudSun, DollarSign, MessageCircle } from "lucide-react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Weather");

  const tabs = [
    { name: "Weather", icon: <CloudSun size={18} /> },
    { name: "Currency", icon: <DollarSign size={18} /> },
    { name: "Quote", icon: <MessageCircle size={18} /> },
  ];

  return (
    <div className="app-container">
      <div className="app-content">
        <h1 className="app-title">🌍 InfoHub</h1>

        <div className="tabs">
          {tabs.map(tab => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`tab-button ${activeTab === tab.name ? "active" : ""}`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        <div className="module-container">
          {activeTab === "Weather" && <WeatherModule />}
          {activeTab === "Currency" && <CurrencyConverter />}
          {activeTab === "Quote" && <QuoteGenerator />}
        </div>

        <footer className="footer">
          Built with React + Express + Tailwind
        </footer>
      </div>
    </div>
  );
}

export default App;
