import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";
import bikes from "../../database/bikes_data";
import { locateBike } from "../../models/bikes";
import BikeSearchAutocomplete from "../Search/BikeSearchAutocomplete";
import "./OnroadBanner.css";

const OnroadBanner = () => {
	const [query, setQuery] = useState("");
	const navigate = useNavigate();

	const handlePrice = (e) => {
		e.preventDefault();
		const trimmed = query.trim();
		if (!trimmed) {
			toast.info("Please search and select a bike or scooter.", {
				theme: "dark",
			});
			return;
		}

		const exactMatch = locateBike(bikes, trimmed);
		const partialMatch =
			exactMatch ||
			bikes.find((b) =>
				`${b.brand} ${b.model}`.toLowerCase().includes(trimmed.toLowerCase())
			);

		if (partialMatch) {
			navigate(`/OnRoadPrice/${encodeURIComponent(partialMatch.model)}`);
			setQuery("");
		} else {
			toast.info(`No bike found matching "${trimmed}".`, { theme: "dark" });
		}
	};

	return (
		<div
			className="container-fluid rounded-4 shadow-sm position-relative mt-5 onroad-banner-wrap"
			style={{ backgroundImage: 'url("/asset/images/bikes/S1_Pro_X.webp")' }}
		>
			{/* Overlay and Search Box */}
			<div className="overlay-text rounded-4 d-flex justify-content-center align-items-center">
				<div className="search-box text-center border border-secondary shadow-lg">
					<span className="badge bg-danger rounded-5 px-3 py-2 text-uppercase mb-3">
						<FaMapMarkerAlt className="me-1" /> Real State &amp; City RTO Rates
					</span>
					<h2 className="text-white fw-bold mb-2">
						Get On-Road Price in Your City
					</h2>
					<p className="text-light opacity-75 small mb-4">
						Pick any motorcycle, scooter, or electric ride for exact ex-showroom, RTO tax, and insurance breakdown.
					</p>
					<form
						className="d-flex flex-column flex-sm-row gap-2 align-items-stretch align-items-sm-center"
						role="search"
						onSubmit={handlePrice}
					>
						<div className="flex-grow-1">
							<BikeSearchAutocomplete
								bikes={bikes}
								value={query}
								onChange={setQuery}
								onSelect={(bike) => {
									navigate(`/OnRoadPrice/${encodeURIComponent(bike.model)}`);
									setQuery("");
								}}
								placeholder="Search Bikes, Scooters or EVs..."
								ariaLabel="Search bike for on-road price"
								size="lg"
								footerHint="Click to check city on-road price"
							/>
						</div>
						<button
							className="btn btn-danger rounded-5 px-4 py-2 fw-semibold flex-shrink-0 onroad-submit-btn"
							type="submit"
							aria-label="Check on-road price"
						>
							<FaSearch className="me-1" /> Check Price
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default OnroadBanner;
