const Hero = ({ movie }) => {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${movie.banner})` }}
    >
      <div className="hero-content">
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>

        <button className="btn btn-danger">
          ▶ Play Now
        </button>
      </div>
    </div>
  );
};

export default Hero;