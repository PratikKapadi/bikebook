import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCalculator, FaExchangeAlt, FaSearch, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";
import bikes from "../../database/bikes_data";
import { bikeByBrand, brandList } from "../../models/bikes";
import BikeBookSelect from "../Search/BikeBookSelect";
import "./BannerBikeFinder.css";

const BannerBikeFinder = () => {
	const [bike, setBike] = useState({
		brand: "",
		model: "",
	});
	const navigate = useNavigate();
	const brands = brandList(bikes);
	const brandByBikeObject = bikeByBrand(bike.brand, bikes);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (bike.model) {
			navigate(`/bike/${encodeURIComponent(bike.model)}`);
			return;
		}
		if (bike.brand) {
			navigate(`/brand/${encodeURIComponent(bike.brand)}`);
			return;
		}
		toast.info("Please select a brand or model to search.", { theme: "dark" });
	};

	return (
		<div
			className="container-fluid rounded-4 shadow-sm mt-3"
			id="bg"
			style={{ backgroundImage: 'url("/asset/images/bikes/HD_440X.webp")' }}
		>
			<div className="hero-overlay" />
			<div className="hero-content d-flex flex-column justify-content-center align-items-center text-center px-2 px-sm-3 py-4 py-md-5 gap-3">
				<span className="badge bg-danger rounded-5 px-3 py-2 text-uppercase">
					India &amp; Global Two-Wheeler Hub
				</span>
				<h1 className="display-5 fw-bold text-white mb-1">
					Discover Your Perfect Ride
				</h1>
				<p className="text-light opacity-75 col-12 col-md-8 col-lg-6 mb-2">
					Explore 55+ motorcycles, scooters, and electric rides — compare any two models, check real state RTO on-road prices, and plan your monthly EMI.
				</p>

				<form
					onSubmit={handleSubmit}
					className="col-12 col-md-9 col-lg-7 bg-dark bg-opacity-75 p-3 rounded-4 border border-secondary shadow"
				>
					<div className="row g-2 align-items-center">
						<div className="col-12 col-md-5">
							<BikeBookSelect
								options={brands}
								value={bike.brand}
								onChange={(brand) => setBike({ brand, model: "" })}
								placeholder="Select Brand"
								ariaLabel="Select Brand"
								headerLabel="Brands"
							/>
						</div>

						<div className="col-12 col-md-4">
							<BikeBookSelect
								options={brandByBikeObject.map((item) => ({
									value: item.model,
									label: item.model,
									meta: item.price,
								}))}
								value={bike.model}
								onChange={(model) => setBike({ ...bike, model })}
								placeholder="Select Model"
								ariaLabel="Select Model"
								headerLabel={bike.brand ? `${bike.brand} Models` : "Models"}
								disabled={!bike.brand}
							/>
						</div>

						<div className="col-12 col-md-3 d-grid">
							<button
								type="submit"
								className="btn btn-danger rounded-5 fw-semibold"
							>
								<FaSearch className="me-1" /> Search
							</button>
						</div>
					</div>
				</form>

				<div className="d-flex flex-wrap justify-content-center gap-2 mt-2">
					<Link
						to="/compare"
						className="btn btn-outline-light btn-sm rounded-5 px-3"
					>
						<FaExchangeAlt className="me-1" /> Compare Any 2 Bikes
					</Link>
					<Link
						to="/emi-calculator"
						className="btn btn-outline-light btn-sm rounded-5 px-3"
					>
						<FaCalculator className="me-1" /> EMI Calculator
					</Link>
					<Link
						to="/ourchoices"
						className="btn btn-warning btn-sm rounded-5 px-3 fw-semibold"
					>
						<FaStar className="me-1" /> Our Choices
					</Link>
				</div>
			</div>
		</div>
	);
};

export default BannerBikeFinder;
