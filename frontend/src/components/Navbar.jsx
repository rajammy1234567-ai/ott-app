import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark px-4 fixed-top">
      <Link className="navbar-brand text-danger fw-bold" to="/">OTT</Link>

      <div className="d-flex gap-3">
        <Link to="/" className="nav-link text-white">Home</Link>
        <Link to="/mylist" className="nav-link text-white">Wish List</Link>
        <a href="#" className="nav-link text-white">Downloads</a>
      </div>

      <input
        type="text"
        className="form-control w-25"
        placeholder="Search..."
      />

      <div className="text-white">👤</div>
    </nav>
  );
};

export default Navbar;