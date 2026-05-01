import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Player from "./pages/Player";
import MyList from "./pages/MyList";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/player/:id" element={<Player />} />
        <Route path="/mylist" element={<MyList />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;