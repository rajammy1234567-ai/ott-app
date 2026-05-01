import MovieCard from "./MovieCard";

const MovieRow = ({ title, movies }) => {
  return (
    <div className="container mt-4">
      <h4 className="text-white">{title}</h4>
      <div className="d-flex overflow-auto gap-3">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
};

export default MovieRow;