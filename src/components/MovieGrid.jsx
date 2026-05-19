import { useEffect, useState } from "react";
import { API } from "../api";
import MovieCard from "./MovieCard";

function MovieGrid({ search }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => { console.log(API)
    fetch(`${API}/movies?page=0&size=20`)
      .then((res) => res.json())
      .then((data) => setMovies(data.content));
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  if (!movies.length) {
    return <p className="text-center text-gray-500">Loading movies...</p>;
  }

  if (!filteredMovies.length) {
    return (
      <p className="text-center text-gray-500">
        No movies found 😢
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