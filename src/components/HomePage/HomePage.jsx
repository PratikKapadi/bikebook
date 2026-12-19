import React from "react";
import { Link } from "react-router-dom";
import {
	FaCalculator,
	FaExchangeAlt,
	FaMapMarkedAlt,
	FaMotorcycle,
} from "react-icons/fa";
import BannerBikeFinder from "../BannerBikeFinder/BannerBikeFinder";
import CarouselBike from "../Carousel/CarouselBike";
import PopularBrands from "../PopularBrands";
import TopSellingBikes from "../TopSelingBikes";
import UserReviews from "../UserReview/UserReviews";
import OnroadBanner from "../BannerBikeFinder/OnroadBanner";
import SeoMeta from "../SeoMeta";

const QUICK_HIGHLIGHTS = [
	{
		title: "55+ Two-Wheelers",
		subtitle: "Bikes, Scooters & EVs",
		to: "/ourchoices",
		icon: FaMotorcycle,
	},
	{
		title: "Any-to-Any Compare",
		subtitle: "Full specs & features",
		to: "/compare",
		icon: FaExchangeAlt,
	},
	{
		title: "Real RTO Rates",
		subtitle: "8 States & 14 Cities",
		to: "/OnRoadPrice/Hunter 350",
		icon: FaMapMarkedAlt,
	},
	{
		title: "Live EMI Planner",
		subtitle: "Ex-Showroom & On-Road",
		to: "/emi-calculator",
		icon: FaCalculator,
	},
];

const HomePage = () => {
	const homeJsonLd = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: "BikeBook",
		description:
			"Discover, compare, shortlist, and check city-wise on-road prices and EMI for motorcycles, scooters, and electric two-wheelers.",
	};

	return (
		<div className="container">
			<SeoMeta
				title="BikeBook — Compare Bikes, Scooters, Electric Rides, On-Road Prices & EMI"
				description="Explore 55+ motorcycles, scooters, and electric two-wheelers across 15 brands. Compare any two bikes, check state/city RTO on-road prices, and calculate monthly EMI."
				keywords="BikeBook, bikes, scooters, electric bikes, electric scooters, on-road price, bike comparison, EMI calculator"
				canonicalPath="/"
				jsonLd={homeJsonLd}
			/>
			<BannerBikeFinder />

			<div className="row g-3 mt-3">
				{QUICK_HIGHLIGHTS.map(({ title, subtitle, to, icon: Icon }) => (
					<div className="col-6 col-lg-3" key={title}>
						<Link
							to={to}
							className="card border-0 shadow-sm rounded-4 p-2 p-sm-3 text-decoration-none h-100"
							style={{ backgroundColor: "#4a4946", color: "#fff" }}
						>
							<div className="d-flex flex-column flex-sm-row align-items-center text-center text-sm-start gap-2 gap-sm-3">
								<div className="bg-danger rounded-3 p-2 d-flex align-items-center justify-content-center flex-shrink-0">
									<Icon size={20} color="#fff" />
								</div>
								<div>
									<div className="fw-bold small">{title}</div>
									<div className="small opacity-75">{subtitle}</div>
								</div>
							</div>
						</Link>
					</div>
				))}
			</div>

			<CarouselBike />
			<PopularBrands />
			<OnroadBanner />
			<TopSellingBikes />
			<UserReviews />
		</div>
	);
};

export default HomePage;
