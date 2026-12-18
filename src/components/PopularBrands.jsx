import React from "react";
import { Link } from "react-router-dom";

const FEATURED_BRANDS = [
	{ name: "Royal Enfield", logo: "/asset/images/logo/royal_enfield.jpg" },
	{ name: "TVS", logo: "/asset/images/logo/tvs.jpg" },
	{ name: "KTM", logo: "/asset/images/logo/ktm.jpg" },
	{ name: "Bajaj", logo: "/asset/images/logo/bajaj.jpg" },
	{ name: "OLA", logo: "/asset/images/logo/ola.jpg" },
	{ name: "Honda", logo: "/asset/images/logo/honda.jpg" },
	{ name: "Hero", logo: "/asset/images/logo/hero.jpg" },
	{ name: "Yamaha", logo: "/asset/images/logo/yamaha.jpg" },
];

const EXTRA_GLOBAL_EV_BRANDS = [
	"BMW",
	"Harley-Davidson",
	"Suzuki",
	"Vespa",
	"Ultraviolette",
	"Revolt",
	"LiveWire",
];

const PopularBrands = () => {
	return (
		<div className="mt-5">
			<div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-3">
				<div>
					<h4 className="fw-bold mb-1">Popular Brands</h4>
					<p className="text-muted small mb-0">
						Browse bikes, scooters, and EVs by manufacturer
					</p>
				</div>
				<Link to="/brand" className="btn btn-sm btn-outline-danger rounded-5 px-3 align-self-start">
					View All 15 Brands
				</Link>
			</div>

			<div className="row g-3 mt-1">
				{FEATURED_BRANDS.map((brand) => (
					<div className="col-6 col-sm-4 col-md-3" key={brand.name}>
						<Link
							className="d-block text-decoration-none rounded-4 overflow-hidden border shadow-sm bg-white bikebook-card"
							to={`/brand/${brand.name}`}
						>
							<img
								className="img-fluid w-100"
								src={brand.logo}
								alt={brand.name}
							/>
						</Link>
					</div>
				))}
			</div>

			<div
				className="card border-0 rounded-4 p-3 mt-3 shadow-sm"
				style={{ backgroundColor: "#DCDADA" }}
			>
				<div className="d-flex flex-wrap align-items-center gap-2">
					<span className="fw-bold small text-dark me-2">
						More Global &amp; EV Brands:
					</span>
					{EXTRA_GLOBAL_EV_BRANDS.map((brand) => (
						<Link
							key={brand}
							to={`/brand/${brand}`}
							className="btn btn-sm btn-dark rounded-5 px-3"
						>
							{brand}
						</Link>
					))}
				</div>
			</div>
		</div>
	);
};

export default PopularBrands;
