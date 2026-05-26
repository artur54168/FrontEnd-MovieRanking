import { useState } from "react";
import { API } from "../api";
import { movieExtras } from "../utils/movieExtras";

function MovieCard({ movie }) {
  const [email, setEmail] = useState("");
  const [selectedStars, setSelectedStars] = useState(0);
  const [loading, setLoading] = useState(false);

  const extra = movieExtras[movie.title] || {};

  const submitVote = () => {
    if (!email || selectedStars === 0) {
      alert("Podaj email i wybierz ocenę ⭐");
      return;
    }

    setLoading(true);

    fetch(`${API}/votes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        movieId: movie.id,
        value: selectedStars,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.text();
      })
      .then(() => {
        alert("Ocena zapisana ✅");
        setSelectedStars(0);
        setEmail("");
      })
      .catch(() => {
        alert("Błąd przy zapisie ❌");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="group flex flex-col bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-yellow-400/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500">

      {/* IMAGE */}
      <div className="relative aspect-[2/3] overflow-hidden min-h-[420px]">

        <img
  src={extra.image || "https://via.placeholder.com/300x450"}
  alt={movie.title}
  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
/>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* RATING */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-xl flex items-center gap-1 border border-yellow-400/20">
          <span className="text-yellow-400 text-sm">★</span>

          <span className="text-white text-sm font-bold">
            {movie.rating?.toFixed(1) ?? "n/a"}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col gap-4 flex-1">

        {/* TITLE */}
        <h3 className="text-lg font-bold text-white line-clamp-1">
          {movie.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm text-slate-400 line-clamp-3">
          {extra.description || "Brak opisu filmu."}
        </p>

        {/* STARS */}
        <div className="flex items-center gap-1 mt-auto">
          {[...Array(5)].map((_, i) => (
            <button
              key={i}
              onClick={() => setSelectedStars(i + 1)}
              className={`text-2xl transition-transform hover:scale-125 ${
                i < selectedStars
                  ? "text-yellow-400"
                  : "text-slate-600"
              }`}
            >
              ★
            </button>
          ))}
        </div>

        {/* INPUT + BUTTON */}
        <div className="flex gap-2">

          <input
            type="email"
            placeholder="Twój email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none focus:border-yellow-400 transition"
          />

          <button
            onClick={submitVote}
            disabled={loading}
            className="bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 rounded-xl text-sm font-bold transition disabled:opacity-50"
          >
            {loading ? "..." : "Oceń"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default MovieCard;