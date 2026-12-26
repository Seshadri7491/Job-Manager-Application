import { Link } from "react-router-dom";
import board from "../assets/board.png";

const LandingPage = () => {
  return (
    <div className="container min-vh-100 d-flex align-items-center py-5">
      <div className="row align-items-center justify-content-center g-4 w-100">
        <div className="col-12 col-md-6">
          <img
            src={board}
            alt="Job application board"
            className="img-fluid w-100"
          />
        </div>
        <div className="col-12 col-md-6 col-lg-5">
          <h1 className="display-3 text-center text-md-start">Job Manager</h1>
          <p className="mt-4">
            Job Manager is a simple platform that helps you keep track of the
            companies you've applied to and the status of each application. Add
            company names, update application statuses, and view all your
            applications in one place. No spreadsheets, no scattered notes, just
            a simple way to stay on top of your job application journey.
          </p>
          <Link to="/signup" className="btn btn-lg btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
