import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <img src={movie.image} />

      <div className="play-btn">▶</div>

      <div className="overlay">
        <h6>{movie.title}</h6>
        <p>⭐ {movie.rating}</p>
      </div>
    </div>
  );
};

export default MovieCard;