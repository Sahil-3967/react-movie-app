import { Link } from "react-router-dom";
import { useMovieContext } from "../Context/MovieContext";
import "../css/MovieCard.css";

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.imdbID);

  function onFavoriteClick(e) {
    e.preventDefault();
    e.stopPropagation(); // ✅ prevents Link navigation
    if (favorite) removeFromFavorites(movie.imdbID);
    else addToFavorites(movie);
  }

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`}>
        <div className="movie-poster">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={movie.Title}
          />
        </div>
      </Link>

      {/* Favorite button OUTSIDE the link */}
      <button
        className={`favorite-button ${favorite ? "active" : ""}`}
        onClick={onFavoriteClick}
      >
        ♥
      </button>

      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
