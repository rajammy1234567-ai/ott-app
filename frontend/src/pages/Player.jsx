import { useParams } from "react-router-dom";
import movies from "../data/movies.json";

const Player = () => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id == id);

  return (
    <div className="bg-black d-flex justify-content-center align-items-center vh-100">
      <video controls width="80%">
        <source src={movie.video} type="video/mp4" />
      </video>
    </div>
  );
};

export default Player;