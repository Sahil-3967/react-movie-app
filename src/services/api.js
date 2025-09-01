const API_KEY = "381a5275";
const BASE_URL = "http://www.omdbapi.com/";

// Search movies by title keyword
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.Search || []; // OMDb returns { Search: [...] }
};

// Get full movie details by IMDb ID
export const getMovieDetails = async (imdbID) => {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
  );
  const data = await response.json();
  return data;
};
