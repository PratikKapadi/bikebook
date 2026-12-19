import React from "react";
import { Link } from "react-router-dom";

const MainNavbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg bg-body-tertiary py-1 position-relative"
      data-bs-theme="dark"
      style={{ zIndex: 1020 }}
    >
      <div className="container-fluid px-2 px-lg-3">
        <ul className="navbar-nav flex-row flex-wrap align-items-center gap-1 gap-lg-2 w-100">
          <li className="nav-item dropdown">
            <button
              type="button"
              className="dropdown-toggle nav-link text-secondary-emphasis bg-transparent border-0 px-2 py-1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Bikes
            </button>
          <ul className="dropdown-menu">
            <li>
              <Link className="dropdown-item" to="/bike/Hunter 350">
                Royal Enfield Hunter 350
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Pulsar N160">
                Bajaj Pulsar N160
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Duke 390">
                KTM Duke 390
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Classic 350">
                Royal Enfield Classic 350
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/FZS-FI V3">
                Yamaha FZS-FI V3
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/R 1300 GS">
                BMW R 1300 GS
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Continental GT 650">
                Royal Enfield Continental GT 650
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/CB350RS">
                Honda CB350RS
              </Link>
            </li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <button
            type="button"
            className="dropdown-toggle nav-link text-secondary-emphasis bg-transparent border-0 px-2 py-1"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Scooters
          </button>
          <ul className="dropdown-menu">
            <li>
              <Link className="dropdown-item" to="/bike/Pleasure Plus">
                Hero Pleasure Plus
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Activa 6G">
                Honda Activa 6G
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Dio">
                Honda Dio
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Jupiter">
                TVS Jupiter
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Fascino 125 Fi Hybrid">
                Yamaha Fascino 125 Fi Hybrid
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Access 125">
                Suzuki Access 125
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/SXL 125">
                Vespa SXL 125
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/NMAX 155">
                Yamaha NMAX 155
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Aerox 155">
                Yamaha Aerox 155
              </Link>
            </li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <button
            type="button"
            className="dropdown-toggle nav-link text-secondary-emphasis bg-transparent border-0 px-2 py-1"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Electric Rides
          </button>
          <ul className="dropdown-menu">
            <li>
              <h6 className="dropdown-header">Electric Bikes</h6>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/F77 Mach 2">
                Ultraviolette F77 Mach 2
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/RV400">
                Revolt RV400
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/S2 Del Mar">
                LiveWire S2 Del Mar
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Roadster">
                Ola Roadster
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Roadster Pro">
                Ola Roadster Pro
              </Link>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <h6 className="dropdown-header">Electric Scooters</h6>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/iQube">
                TVS iQube
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/Chetak">
                Bajaj Chetak
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/S1 Pro">
                Ola S1 Pro
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/bike/S1 X">
                Ola S1 X
              </Link>
            </li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <button
            type="button"
            className="dropdown-toggle nav-link text-secondary-emphasis bg-transparent border-0 px-2 py-1"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Bike Comparison
          </button>
          <ul className="dropdown-menu">
            <li>
              <Link className="dropdown-item fw-semibold text-danger" to="/compare">
                Compare Any Two Bikes
              </Link>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <Link
                className="dropdown-item"
                to="/compare/Classic 350/Hunter 350"
              >
                Royal Enfield Classic 350 VS Royal Enfield Hunter 350
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/compare/Shine/Splendor Plus">
                Honda Shine VS Hero Splendor Plus
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/compare/Activa 6G/Jupiter">
                Honda Activa 6G VS TVS Jupiter
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/compare/R15 V4/MT 15 V2">
                Yamaha R15 V4 VS Yamaha MT 15 V2
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/compare/Classic 350/Ronin">
                Royal Enfield Classic 350 VS TVS Ronin
              </Link>
            </li>
            <li>
              <Link
                className="dropdown-item"
                to="/compare/Duke 390/Apache RTR 310"
              >
                KTM Duke 390 VS TVS Apache RTR 310
              </Link>
            </li>
            <li>
              <Link
                className="dropdown-item"
                to="/compare/Duke 200/Dominar 400"
              >
                KTM Duke 200 VS Bajaj Dominar 400
              </Link>
            </li>
          </ul>
        </li>
        <li className="nav-item">
          <Link
            className="text-secondary-emphasis nav-link px-2 py-1"
            to={"/brand"}
          >
            Brands
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className="text-secondary-emphasis nav-link px-2 py-1"
            to={"/ourchoices"}
          >
            Our Choices
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className="text-secondary-emphasis nav-link px-2 py-1"
            to={"/emi-calculator"}
          >
            EMI Calculator
          </Link>
        </li>
        </ul>
      </div>
    </nav>
  );
};

export default MainNavbar;
