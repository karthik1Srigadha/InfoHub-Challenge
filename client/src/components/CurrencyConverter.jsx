import { useState } from "react";
import axios from "axios";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const convert = () => {
    axios.get(`/api/currency?amount=${amount}`)
      .then(res => setData(res.data))
      .catch(() => setError("Conversion failed"));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md text-center">
      <h2 className="text-2xl font-semibold mb-3">💱 INR Converter</h2>
      <div className="flex justify-center gap-2 mb-4">
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="border border-gray-300 p-2 rounded w-32"
        />
        <button
          onClick={convert}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Convert
        </button>
      </div>
      {data && (
        <div className="text-lg">
          <p>💵 USD: <span className="font-semibold">{data.usd}</span></p>
          <p>💶 EUR: <span className="font-semibold">{data.eur}</span></p>
        </div>
      )}
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
