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
				<nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
					<div className="container-fluid">
						<Link className="navbar-brand" to="/" id="l1">
							<p className="navbar-brand m-auto fw-bold">
								Bike<span className="text-danger">Book</span>
							</p>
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
							<div className="mx-auto my-2 my-lg-0">
								<form
									className="d-flex gap-2"
									role="search"
									onSubmit={handleHeaderSearch}
								>
									<input
										className="form-control rounded-5 border-light"
										type="search"
										placeholder="Search Bikes, Scooters & EVs"
										aria-label="Search"
										list="header-bike-models"
										value={searchText}
										onChange={(e) => setSearchText(e.target.value)}
									/>
									<datalist id="header-bike-models">
										{bikes.map((item) => (
											<option key={item.model} value={item.model}>
												{item.brand} {item.model}
											</option>
										))}
									</datalist>
									<button
										className="btn btn-outline-light rounded-5"
										type="submit"
										aria-label="Submit search"
									>
										<FaSearch />
									</button>
								</form>
							</div>
							<ul className="navbar-nav ms-auto">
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
