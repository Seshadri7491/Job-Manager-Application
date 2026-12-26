import { Link } from "react-router-dom";
import logo from "../assets/jobsJ.png";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top">
      <div className="container">
        <a href="#" className="navbar-brand">
          <img src={logo} alt="logo" width="40px" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="navbar-collapse justify-content-md-end gap-md-2"
          id="navbarNav"
        >
          <Link
            to="/signup"
            className="btn btn-lg btn-primary d-block my-2 mt-md-0"
          >
            Sign up
          </Link>
          <Link
            to="/login"
            className="btn btn-lg btn-outline-light d-block my-2 mt-md-0"
          >
            Log in
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
