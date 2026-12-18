import React, { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import bikes from "../database/bikes_data";
import { isElectricBike, locateBike } from "../models/bikes";
import BikeCard from "./BrandBikes/BikeCard";
import SeoMeta from "./SeoMeta";

const OUR_CHOICES_CATALOG = [
	{ model: "Hunter 350", rating: 4.5, category: "Bikes", highlight: "Urban Favorite" },
	{ model: "Meteor 350", rating: 4.7, category: "Bikes", highlight: "Highway Cruiser" },
	{ model: "Karizma XMR 210", rating: 4.6, category: "Bikes", highlight: "Sport Tourer" },
	{ model: "Duke 390", rating: 4.7, category: "Bikes", highlight: "Street Performance" },
	{ model: "R 1300 GS", rating: 4.9, category: "Bikes", highlight: "Global ADV Flagship" },
	{ model: "Dominar 400", rating: 4.8, category: "Bikes", highlight: "Touring Value" },
	{ model: "Activa 6G", rating: 4.5, category: "Scooters", highlight: "Best-Selling Scooter" },
	{ model: "NMAX 155", rating: 4.7, category: "Scooters", highlight: "Global Maxi-Scooter" },
	{ model: "Access 125", rating: 4.6, category: "Scooters", highlight: "Family Commuter" },
	{ model: "F77 Mach 2", rating: 4.9, category: "Electric", highlight: "Flagship EV Bike" },
	{ model: "iQube", rating: 4.7, category: "Electric", highlight: "Smart Family EV" },
	{ model: "Chetak", rating: 4.6, category: "Electric", highlight: "Classic Metal EV" },
];

const FILTER_TABS = ["All", "Bikes", "Scooters", "Electric"];

const TopSellingBikes = () => {
	const [activeCategory, setActiveCategory] = useState("All");
	const location = useLocation();
	const isStandalonePage = location.pathname === "/ourchoices";

	const resolvedChoices = useMemo(() => {
		return OUR_CHOICES_CATALOG.map((entry) => {
			const bike = locateBike(bikes, entry.model);
			return bike ? { ...entry, bike } : null;
		}).filter(Boolean);
	}, []);

	const filteredChoices = useMemo(() => {
		if (activeCategory === "All") return resolvedChoices;
		return resolvedChoices.filter((item) => {
			if (activeCategory === "Electric") return isElectricBike(item.bike);
			return item.category === activeCategory;
		});
	}, [activeCategory, resolvedChoices]);

	return (
		<div className="container my-5" id="Top_Selling">
			{isStandalonePage && (
				<SeoMeta
					title="Our Choices & Top Selling Bikes, Scooters & EVs | BikeBook"
					description="Explore BikeBook's top-selling and handpicked motorcycles, scooters, and electric rides with verified specs, pricing, on-road rates, and EMI tools."
					keywords="top selling bikes, best scooters, best electric scooters, BikeBook our choices"
					canonicalPath="/ourchoices"
				/>
			)}
			<div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
				<div>
					{isStandalonePage ? (
						<h1 className="h2 fw-bold mb-1">
							Our Choices &amp; Top Selling Two-Wheelers
						</h1>
					) : (
						<h3 className="fw-bold mb-1">
							Our Choices &amp; Top Selling Two-Wheelers
						</h3>
					)}
					<p className="text-muted mb-0">
						Handpicked motorcycles, scooters, and electric rides updated with latest specs and pricing.
					</p>
				</div>

				<div className="d-flex flex-wrap gap-2">
					{FILTER_TABS.map((tab) => (
						<button
							key={tab}
							type="button"
							className={`btn btn-sm rounded-5 px-3 fw-semibold ${
								activeCategory === tab ? "btn-danger" : "btn-outline-dark"
							}`}
							onClick={() => setActiveCategory(tab)}
						>
							{tab}
						</button>
					))}
				</div>
			</div>

			<div className="row g-4">
				{filteredChoices.map(({ bike, rating, highlight }) => (
					<div className="col-12 col-md-6 col-lg-4" key={bike.model}>
						<BikeCard bike={bike} badgeText={highlight} rating={rating} />
					</div>
				))}
			</div>
		</div>
	);
};

export default TopSellingBikes;
