import { useState } from "react";
import axios from "axios";
import { MessageSquare } from "lucide-react";

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuote = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get("https://infohub-challenge-6mlj.onrender.com/api/quote");
      setQuote(res.data);
    } catch {
      setError("Failed to fetch quote.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center text-gray-100 border border-slate-700 transition-all">
      <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center gap-2">
        <MessageSquare className="text-purple-400" /> Motivational Quote
      </h2>

      <button
        onClick={getQuote}
        className="border border-purple-500 text-purple-300 hover:bg-purple-600 hover:text-white px-5 py-2 rounded-lg transition-all"
      >
        Get Quote
      </button>

      {loading && <p className="mt-3 text-purple-300 animate-pulse">Loading...</p>}
      {error && <p className="text-red-400 mt-2">{error}</p>}

      {quote && (
        <div className="mt-5 animate-fade-in">
          <p className="italic text-lg text-gray-200 mb-2">“{quote.quote}”</p>
          <p className="text-sm text-gray-400">— {quote.author}</p>
        </div>
      )}
    </div>
  );
}
