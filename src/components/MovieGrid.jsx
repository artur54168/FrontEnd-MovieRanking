import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { API } from "../api";

function MovieGrid({ search }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(`${API}/movies?page=0&size=20`)
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA:", data);
        setMovies(data.content || []);
      })
      .catch((err) => {
        console.error("FETCH ERROR:", err);
      });
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  if (!movies.length) {
    return (
      <p className="text-center text-gray-500 text-xl">
        Loading movies...
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {filteredMovies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieGrid;