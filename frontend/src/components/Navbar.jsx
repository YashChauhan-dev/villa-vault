import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg bg-body-tertiary border-bottom mb-4 sticky-top"
        style={{
          height: "4rem",
          backgroundColor: "white",
          padding: "0 1rem 0 1rem",
        }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/listings">
            <i
              class="fa-solid fa-house-crack"
              style={{ color: "#fe424d", fontSize: "1.5rem" }}
            ></i>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <Link className="nav-link" aria-current="page" to="/listings">
                Home
              </Link>
              <Link className="nav-link" to="/listings">
                All Listings
              </Link>
              <Link className="nav-link" to="/listings/new">
                Add new Listing
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
