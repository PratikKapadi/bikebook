import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaMotorcycle } from "react-icons/fa";
import bikes from "../../database/bikes_data";
import { bikeByBrand, brandList, isElectricBike } from "../../models/bikes";
import SeoMeta from "../SeoMeta";
import BikeCard from "./BikeCard";

const CATEGORY_TABS = ["All", "Bikes", "Scooters", "Electric"];

const BrandBikes = () => {
	const { brand } = useParams();
	const navigate = useNavigate();
	const [activeCategory, setActiveCategory] = useState("All");

	const allBrands = useMemo(() => brandList(bikes), []);

	const brandMatches = useMemo(() => {
		if (!brand) return bikes;
		return bikeByBrand(brand, bikes);
	}, [brand]);

	const filteredBikes = useMemo(() => {
		if (activeCategory === "All") return brandMatches;
		return brandMatches.filter((item) => {
			const electric = isElectricBike(item);
			const isScooter = (item.type || "").toLowerCase().includes("scooter");
			if (activeCategory === "Electric") return electric;
			if (activeCategory === "Scooters") return isScooter && !electric;
			return !isScooter && !electric;
		});
	}, [activeCategory, brandMatches]);

	const handleBrandSelect = (nextBrand) => {
		setActiveCategory("All");
		if (!nextBrand) {
			navigate("/brand");
		} else {
			navigate(`/brand/${encodeURIComponent(nextBrand)}`);
		}
	};

	return (
		<div className="container my-4">
			<SeoMeta
				title={
					brand
						? `${brand} Bikes, Scooters & EVs — Prices & Specs | BikeBook`
						: "All Two-Wheeler Brands Catalog | BikeBook"
				}
				description={
					brand
						? `Browse all ${brand} motorcycles, scooters, and electric rides on BikeBook with ex-showroom prices, specs, on-road rates, and EMI calculator.`
						: "Explore 55+ motorcycles, scooters, and electric two-wheelers across 15 top brands on BikeBook."
				}
				keywords={
					brand
						? `${brand} bikes, ${brand} scooters, ${brand} price list`
						: "bike brands, Royal Enfield, Honda, Yamaha, TVS, Bajaj, KTM, BMW, Ather"
				}
				canonicalPath={brand ? `/brand/${encodeURIComponent(brand)}` : "/brand"}
			/>
			<div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
				<div>
					<h1 className="h2 fw-bold mb-1 d-flex flex-wrap align-items-center gap-2">
						<FaMotorcycle className="text-danger flex-shrink-0" />
						<span>{brand ? `${brand} Two-Wheelers` : "All Brands Catalog"}</span>
						<span className="badge bg-dark fs-6 rounded-5">
							{filteredBikes.length} Models
						</span>
					</h1>
					<p className="text-muted mb-0">
						Explore bikes, scooters, and electric vehicles by manufacturer.
					</p>
				</div>

				<div className="d-flex flex-wrap gap-2">
					{CATEGORY_TABS.map((tab) => (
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

			<div
				className="card border-0 rounded-4 p-3 mb-4"
				style={{ backgroundColor: "#DCDADA" }}
			>
				<div className="d-flex flex-wrap align-items-center gap-2">
					<button
						type="button"
						className={`btn btn-sm rounded-5 px-3 fw-semibold ${
							!brand ? "btn-danger" : "btn-light"
						}`}
						onClick={() => handleBrandSelect("")}
					>
						All Brands
					</button>
					{allBrands.map((itemBrand) => (
						<button
							key={itemBrand}
							type="button"
							className={`btn btn-sm rounded-5 px-3 fw-semibold ${
								brand === itemBrand ? "btn-danger" : "btn-light"
							}`}
							onClick={() => handleBrandSelect(itemBrand)}
						>
							{itemBrand}
						</button>
					))}
				</div>
			</div>

			{filteredBikes.length === 0 ? (
				<div className="card border-0 shadow-sm rounded-4 p-5 text-center">
					<h4 className="fw-bold mb-2">No Vehicles Found</h4>
					<p className="text-muted mb-3">
						No matching models were found for this filter.
					</p>
					<div className="d-flex justify-content-center gap-2">
						<button
							type="button"
							className="btn btn-danger rounded-5 px-4"
							onClick={() => handleBrandSelect("")}
						>
							View All Brands
						</button>
						<Link to="/" className="btn btn-outline-dark rounded-5 px-4">
							Go Home
						</Link>
					</div>
				</div>
			) : (
				<div className="row g-4">
					{filteredBikes.map((bike) => (
						<div className="col-12 col-md-6 col-lg-4" key={bike.model}>
							<BikeCard bike={bike} />
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default BrandBikes;
