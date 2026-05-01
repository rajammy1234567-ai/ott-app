import { useParams, useNavigate } from "react-router-dom";
import movies from "../data/movies.json";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id == id);

  return (
    <div className="bg-dark text-white p-5">
      <img src={movie.banner} className="w-100 mb-4" />

      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>

      <button
        className="btn btn-danger"
        onClick={() => navigate(`/player/${movie.id}`)}
      >
        ▶ Play
      </button>
    </div>
  );
};

export default MovieDetails;