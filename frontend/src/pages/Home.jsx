import movies from "../data/movies.json";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";

const Home = () => {
  return (
    <div className="bg-dark text-white pt-5">
      <Hero movie={movies[0]} />

      <MovieRow title="Continue Watching" movies={movies} />
      <MovieRow title="Only on Danush" movies={movies} />
      <MovieRow title="Top 5" movies={movies} />
      <MovieRow title="Your Next Watch" movies={movies} />
      <MovieRow title="Top Searches" movies={movies} />
      <MovieRow title="Upcoming Movies" movies={movies} />
       <MovieRow title="Kids" movies={movies} />
        <MovieRow title="My List" movies={movies} />
    </div>
  );
};

export default Home;