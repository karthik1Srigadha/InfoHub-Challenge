import { useState } from "react";
import axios from "axios";
import { DollarSign, Euro, IndianRupee } from "lucide-react";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const convert = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`https://infohub-challenge-6mlj.onrender.com/api/currency?amount=${amount}`);
      setData(res.data);
    } catch {
      setError("Conversion failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center text-gray-100 border border-slate-700">
      <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center gap-2">
        <IndianRupee className="text-green-400" />
        INR Converter
      </h2>

      <div className="flex justify-center items-center gap-3 mb-4">
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="border border-slate-600 bg-slate-900 p-2 rounded text-center text-gray-100 w-32"
        />
        <button
          onClick={convert}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg border border-blue-500 transition-all"
        >
          Convert
        </button>
      </div>

      {loading && <p className="text-blue-300 animate-pulse">Converting...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {data && (
        <div className="space-y-1 text-lg font-medium mt-2">
          <p className="flex justify-center items-center gap-2">
            💵 USD: <span className="text-green-300">{data.usd}</span>
          </p>
          <p className="flex justify-center items-center gap-2">
            💶 EUR: <span className="text-yellow-300">{data.eur}</span>
          </p>
        </div>
      )}
    </div>
  );
}
