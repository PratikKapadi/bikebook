import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import bikes from "../../database/bikes_data";
import { locateBike } from "../../models/bikes";
import "./CarouselBike.css";

const GLOBAL_POPULAR_LIST = [
	{ model: "Splendor Plus", globalTag: "#1 Global Commuter" },
	{ model: "Activa 6G", globalTag: "Global Top Scooter" },
	{ model: "Classic 350", globalTag: "Global Retro Leader" },
	{ model: "R 1300 GS", globalTag: "Global ADV Benchmark" },
	{ model: "NMAX 155", globalTag: "Global Maxi-Scooter" },
	{ model: "Chetak", globalTag: "Global EV Scooter" },
	{ model: "iQube", globalTag: "Popular Family EV" },
	{ model: "F77 Mach 2", globalTag: "Global Electric Sport" },
];

const CarouselBike = () => {
	const popularItems = GLOBAL_POPULAR_LIST.map((entry) => {
		const bike = locateBike(bikes, entry.model);
		return bike ? { ...entry, bike } : null;
	}).filter(Boolean);

	const settings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 3000,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	};

	return (
		<div className="container mt-5">
			<div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-2">
				<div>
					<h4 className="mb-1">Popular Bikes Globally</h4>
					<p className="text-muted small mb-0">
						Top-selling and flagship bikes, scooters, and electric two-wheelers worldwide
					</p>
				</div>
			</div>
			<div className="carousel-container">
				<Slider {...settings}>
					{popularItems.map(({ bike, globalTag }) => (
						<div className="image-slide" key={bike.model}>
							<Link
								to={`/bike/${bike.model}`}
								className="text-decoration-none d-block popular-global-card"
							>
								<div className="position-relative bg-white overflow-hidden">
									<span
										className="badge bg-danger position-absolute"
										style={{ top: "10px", left: "10px", zIndex: 2 }}
									>
										{globalTag}
									</span>
									<span
										className="badge bg-dark position-absolute"
										style={{ top: "10px", right: "10px", zIndex: 2 }}
									>
										{bike.type}
									</span>
									<img
										src={bike.imageURL}
										alt={`${bike.brand} ${bike.model}`}
										className="carousel-image"
									/>
								</div>
								<div className="p-3 popular-global-footer">
									<h6 className="mb-1 text-white text-truncate">
										{bike.brand} {bike.model}
									</h6>
									<div className="d-flex justify-content-between align-items-center">
										<span className="fw-bold" style={{ color: "#ffe700" }}>
											{bike.price}
										</span>
										<small className="text-light opacity-75">
											{bike.specifications?.Engine}
										</small>
									</div>
								</div>
							</Link>
						</div>
					))}
				</Slider>
			</div>
		</div>
	);
};

export default CarouselBike;
