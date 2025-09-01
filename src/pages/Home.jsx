import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import "../css/Home.css";

const API_KEY = "381a5275";
const BASE_URL = "http://www.omdbapi.com/";

// Default search terms for initial movies
const defaultSearchTerms = ["Avengers", "Batman", "Inception", "Interstellar", "Spider-Man"];

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [defaultMovies, setDefaultMovies] = useState([]);

  // Fetch multiple default movies on page load
  useEffect(() => {
    const fetchDefaultMovies = async () => {
      try {
        setLoading(true);
        const results = [];

        // Fetch each term in parallel
        await Promise.all(
          defaultSearchTerms.map(async (term) => {
            const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${term}`);
            const data = await res.json();
            if (data.Search) results.push(...data.Search);
          })
        );

        // Remove duplicates
        const uniqueResults = Array.from(
          new Map(results.map((movie) => [movie.imdbID, movie])).values()
        );

        setMovies(uniqueResults);
        setDefaultMovies(uniqueResults); // save as default
      } catch (err) {
        console.error(err);
        setError("Failed to fetch default movies");
      } finally {
        setLoading(false);
      }
    };

    fetchDefaultMovies();
  }, []);

  // Fetch movies based on search term
  useEffect(() => {
    const fetchMovies = async () => {
      if (!searchTerm) {
        // Restore default movies if search is empty
        if (defaultMovies.length > 0) {
          setMovies(defaultMovies);
        }
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}`);
        const data = await res.json();
        if (data.Search) setMovies(data.Search);
        else setMovies([]);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchTerm, defaultMovies]);

  const handleSearch = (e) => {
    e.preventDefault();
    // The searchTerm state triggers the useEffect
  };

  return (
    <div className="Home">
      <form onSubmit={handleSearch} className="Search-form">
        <input
          type="text"
          placeholder="Search for a movie..."
          className="Search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="Search-button">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="Movie-Grid">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard movie={movie} key={movie.imdbID} />)
        ) : (
          <p>No movies found</p>
        )}
      </div>
    </div>
  );
}

export default Home;
