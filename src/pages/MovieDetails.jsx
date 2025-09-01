import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

function MovieDetails() {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_KEY = "381a5275" // ✅ Your API key

  useEffect(() => {
    async function fetchMovie() {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
        )
        const data = await res.json()

        console.log("Fetched movie details:", data) // 🔍 Debugging

        if (data.Response === "True") {
          setMovie(data)
        } else {
          setError("Movie not found")
        }
      } catch (err) {
        setError("Error fetching movie details")
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
  }, [imdbID])

  if (loading) return <p>Loading movie details...</p>
  if (error)
    return (
      <div>
        <p>{error}</p>
        <Link to="/">⬅ Back to Home</Link>
      </div>
    )

  return (
    <div className="movie-details">
      <h1>{movie.Title}</h1>
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.Title}
      />
      <p><strong>Year:</strong> {movie.Year}</p>
      <p><strong>Rated:</strong> {movie.Rated}</p>
      <p><strong>Released:</strong> {movie.Released}</p>
      <p><strong>Runtime:</strong> {movie.Runtime}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Director:</strong> {movie.Director}</p>
      <p><strong>Writer:</strong> {movie.Writer}</p>
      <p><strong>Actors:</strong> {movie.Actors}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <p><strong>Language:</strong> {movie.Language}</p>
      <p><strong>Country:</strong> {movie.Country}</p>
      <p><strong>Awards:</strong> {movie.Awards}</p>
      <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
      <br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  )
}

export default MovieDetails
