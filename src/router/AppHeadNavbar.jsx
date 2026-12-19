import React, { useContext, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { FaHeart, FaSearch, FaUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import { WishlistContext } from "../App";
import bikes from "../database/bikes_data";
import { locateBike } from "../models/bikes";
import "../router/AppHeadNavbar.css";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/footer/Footer";
import BikeSearchAutocomplete from "../components/Search/BikeSearchAutocomplete";

const AppHeadNavbar = () => {
	const [searchText, setSearchText] = useState("");
	const navigate = useNavigate();
	const { wishlist } = useContext(WishlistContext);

	const handleHeaderSearch = (e) => {
		e.preventDefault();
		const trimmed = searchText.trim();
		if (!trimmed) return;

		const exactMatch = locateBike(bikes, trimmed);
		const partialMatch =
			exactMatch ||
			bikes.find((b) =>
				`${b.brand} ${b.model}`.toLowerCase().includes(trimmed.toLowerCase())
			);

		if (partialMatch) {
			navigate(`/bike/${encodeURIComponent(partialMatch.model)}`);
			setSearchText("");
		} else {
			toast.info(`No bike found matching "${trimmed}".`, { theme: "dark" });
		}
	};

	return (
		<>
			<div>
				<nav
					className="navbar navbar-expand-lg bg-dark position-relative"
					data-bs-theme="dark"
					style={{ zIndex: 1030 }}
				>
					<div className="container-fluid px-3 px-lg-4">
						<Link className="navbar-brand fw-bold fs-4 mb-0 py-1" to="/" id="l1">
							Bike<span className="text-danger">Book</span>
						</Link>
						<button
							className="navbar-toggler"
							type="button"
							data-bs-toggle="collapse"
							data-bs-target="#navbarSupportedContent"
							aria-controls="navbarSupportedContent"
							aria-expanded="false"
							aria-label="Toggle navigation"
						>
							<span className="navbar-toggler-icon"></span>
						</button>
						<div
							className="collapse navbar-collapse"
							id="navbarSupportedContent"
						>
							<div
								className="mx-auto my-2 my-lg-0 w-100"
								style={{ maxWidth: "460px" }}
							>
								<form
									className="d-flex gap-2 align-items-center"
									role="search"
									onSubmit={handleHeaderSearch}
								>
									<div className="flex-grow-1">
										<BikeSearchAutocomplete
											bikes={bikes}
											value={searchText}
											onChange={setSearchText}
											onSelect={(bike) => {
												navigate(`/bike/${encodeURIComponent(bike.model)}`);
												setSearchText("");
											}}
											placeholder="Search Bikes, Scooters & EVs"
											ariaLabel="Search bikes, scooters, and electric vehicles"
											widePopup
											footerHint="Click to view specs & reviews"
										/>
									</div>
									<button
										className="btn btn-danger rounded-5 px-3 flex-shrink-0"
										type="submit"
										aria-label="Submit search"
									>
										<FaSearch />
									</button>
								</form>
							</div>
							<ul className="navbar-nav ms-lg-auto flex-row flex-wrap gap-3 gap-lg-1 mt-2 mt-lg-0">
								<li className="nav-item">
									<Link className="nav-link d-flex align-items-center gap-1" to="/wishlist">
										<FaHeart className="text-danger" />
										<span>Wishlist</span>
										{wishlist.length > 0 && (
											<span className="badge rounded-pill bg-danger ms-1">
												{wishlist.length}
											</span>
										)}
									</Link>
								</li>
								<li className="nav-item">
									<Link className="nav-link" to="/login-register">
										<FaUserCircle className="me-1" /> Login/Register
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</nav>
			</div>
			<MainNavbar />

			<main className="min-vh-100">
				<Outlet />
			</main>
			<Footer />
		</>
	);
};

export default AppHeadNavbar;
