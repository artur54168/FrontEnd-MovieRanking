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
    console.log(import.meta.env.BACKEND_URL);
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
    <div className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-primary/10 hover:border-primary/50 transition-all duration-300">

      {/* IMAGE */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={extra.image || "https://via.placeholder.com/300x450"}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* RATING BADGE */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1">
          <span className="text-primary text-sm">★</span>
          <span className="text-white text-xs font-bold">
            {movie.rating?.toFixed(1) ?? "n/a"}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-3 flex-1">

        {/* TITLE */}
        <h3 className="text-base font-bold text-black dark:text-white line-clamp-1">
          {movie.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
          {extra.description || "No description available"}
        </p>

        {/* STARS */}
        <div className="flex items-center gap-1 mt-auto">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              onClick={() => setSelectedStars(i + 1)}
              className={`cursor-pointer text-lg ${
                i < selectedStars
                  ? "text-primary"
                  : "text-slate-300 dark:text-slate-600"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        {/* INPUT + BUTTON */}
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-slate-100 dark:bg-primary/5 border border-slate-200 dark:border-primary/20 rounded-lg px-2 py-1 text-xs outline-none"
          />

          <button
            onClick={submitVote}
            disabled={loading}
            className="bg-primary text-black px-3 py-1 rounded-lg text-xs font-bold disabled:opacity-50"
          >
            {loading ? "..." : "Rate"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default MovieCard;