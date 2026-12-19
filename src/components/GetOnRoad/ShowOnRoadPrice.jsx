import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
	calculateOnRoadBreakdown,
	citiesByState,
	formatINR,
	locateBike,
	locateCity,
	stateList,
} from "../../models/bikes";
import bikes from "../../database/bikes_data";
import cityCharges from "../../database/city_charges";
import SeoMeta from "../SeoMeta";
import VariantPrice from "./VariantPrice";

const ShowOnRoadPrice = ({ model }) => {
	const bike = locateBike(bikes, model);
	const states = useMemo(() => stateList(cityCharges), []);
	const [selectedState, setSelectedState] = useState(cityCharges[0].state);
	const [selectedCity, setSelectedCity] = useState(cityCharges[0].city);
	const [includeOwnDamage, setIncludeOwnDamage] = useState(false);
	const [includeFastCharger, setIncludeFastCharger] = useState(false);

	const stateCities = useMemo(
		() => citiesByState(selectedState, cityCharges),
		[selectedState]
	);

	const cityData = useMemo(
		() => locateCity(cityCharges, selectedCity) || stateCities[0] || cityCharges[0],
		[selectedCity, stateCities]
	);

	const handleStateChange = (e) => {
		const nextState = e.target.value;
		setSelectedState(nextState);
		const matchingCities = citiesByState(nextState, cityCharges);
		if (matchingCities.length > 0) {
			setSelectedCity(matchingCities[0].city);
		}
	};

	if (!bike) {
		return (
			<div className="container my-5 text-center">
				<div className="card border-0 shadow-sm rounded-4 p-5">
					<h3 className="fw-bold mb-2">Model Not Found</h3>
					<p className="text-muted mb-3">
						We could not find on-road pricing details for &ldquo;{model}&rdquo;.
					</p>
					<Link to="/" className="btn btn-danger rounded-5 mx-auto">
						Back to Home
					</Link>
				</div>
			</div>
		);
	}

	const breakdown = calculateOnRoadBreakdown(bike, cityData, {
		includeOwnDamage,
		includeFastCharger,
	});

	return (
		<>
			<SeoMeta
				title={`${bike.brand} ${bike.model} On-Road Price in ${cityData.city}, ${cityData.state} | BikeBook`}
				description={`Check ${bike.brand} ${bike.model} estimated on-road price in ${cityData.city}, ${cityData.state}: Ex-showroom ${formatINR(breakdown.exShowroom)}, RTO tax (${breakdown.roadTaxRate}%), 5-year insurance, and variant breakdown.`}
				keywords={`${bike.brand} ${bike.model} on road price, ${cityData.city} RTO tax, ${cityData.state} two wheeler tax`}
				image={bike.imageURL}
				canonicalPath={`/OnRoadPrice/${encodeURIComponent(bike.model)}`}
			/>
			<div className="d-flex flex-column flex-md-row mt-3 px-0 px-lg-3 gap-4 w-100 align-items-start">
				<div className="text-left w-100 h-100">
					<img
						src={bike.imageURL}
						alt={bike.model}
						className="rounded-3 img-fluid bg-white p-2 border"
						style={{ maxHeight: "340px", objectFit: "contain", width: "100%" }}
					/>

					<div className="row g-2 mt-3">
						<div className="col-12 col-sm-6">
							<label className="form-label fw-semibold" htmlFor="state">
								State
							</label>
							<select
								className="form-select"
								name="state"
								id="state"
								value={selectedState}
								onChange={handleStateChange}
							>
								{states.map((state) => (
									<option key={state} value={state}>
										{state}
									</option>
								))}
							</select>
						</div>

						<div className="col-12 col-sm-6">
							<label className="form-label fw-semibold" htmlFor="city">
								City
							</label>
							<select
								className="form-select"
								name="city"
								id="city"
								value={cityData.city}
								onChange={(e) => setSelectedCity(e.target.value)}
							>
								{stateCities.map((entry) => (
									<option key={entry.city} value={entry.city}>
										{entry.city}
									</option>
								))}
							</select>
						</div>
					</div>

					<div className="card border-0 rounded-3 p-3 mt-3" style={{ background: "#DCDADA" }}>
						<div className="form-check form-switch mb-2">
							<input
								className="form-check-input"
								type="checkbox"
								id="od-insurance-toggle"
								checked={includeOwnDamage}
								onChange={(e) => setIncludeOwnDamage(e.target.checked)}
							/>
							<label className="form-check-label fw-semibold" htmlFor="od-insurance-toggle">
								Comprehensive Insurance (Add 1-Yr Own Damage)
							</label>
						</div>

						{breakdown.isElectric && (
							<div className="form-check form-switch mb-0">
								<input
									className="form-check-input"
									type="checkbox"
									id="ev-charger-toggle"
									checked={includeFastCharger}
									onChange={(e) => setIncludeFastCharger(e.target.checked)}
								/>
								<label className="form-check-label fw-semibold" htmlFor="ev-charger-toggle">
									Optional EV Fast Home Charger (+₹12,500)
								</label>
							</div>
						)}
					</div>
				</div>

				<div className="d-flex flex-column h-100 gap-3 my-auto w-100">
					<div>
						<h1 className="h2 mb-1">
							{bike.brand} {bike.model} On-Road Price
						</h1>
						<span className="badge bg-dark me-2">
							{cityData.city}, {cityData.state}
						</span>
						{breakdown.isElectric && (
							<span className="badge bg-success">EV Tax &amp; Reg. Exemption Applied</span>
						)}
					</div>

					<div className="table-responsive">
						<table className="table mb-0 align-middle">
							<tbody>
								<tr>
									<th className="py-3">Ex-Showroom Price</th>
									<td className="py-3 text-end text-nowrap">{formatINR(breakdown.exShowroom)}</td>
								</tr>
								<tr>
									<th className="py-3">
										RTO Road Tax ({breakdown.roadTaxRate}% &bull; {cityData.state})
									</th>
									<td className="py-3 text-end text-nowrap">
										{breakdown.roadTax === 0 ? "₹0 (EV Exempt)" : formatINR(breakdown.roadTax)}
									</td>
								</tr>
								<tr>
									<th className="py-3">
										{includeOwnDamage
											? "Insurance (5-Yr TP + 1-Yr OD)"
											: "Mandatory 5-Yr Third-Party Insurance"}
									</th>
									<td className="py-3 text-end text-nowrap">{formatINR(breakdown.insurance)}</td>
								</tr>
								<tr>
									<th className="py-3">Registration &amp; RC Smart Card</th>
									<td className="py-3 text-end text-nowrap">
										{breakdown.registrationFee + breakdown.smartCardFee === 0
											? "₹0 (MoRTH EV Waiver)"
											: formatINR(breakdown.registrationFee + breakdown.smartCardFee)}
									</td>
								</tr>
								<tr>
									<th className="py-3">HSRP Plate &amp; Statutory Charges</th>
									<td className="py-3 text-end text-nowrap">{formatINR(breakdown.hsrpCharges)}</td>
								</tr>
								{breakdown.isElectric && (
									<tr>
										<th className="py-3">Home Charger</th>
										<td className="py-3 text-end text-nowrap">
											{breakdown.chargerCost === 0
												? "Bundled (₹0)"
												: formatINR(breakdown.chargerCost)}
										</td>
									</tr>
								)}
								<tr className="table-active">
									<th className="py-3 fs-5">Estimated On-Road Price</th>
									<td className="py-3 text-end text-nowrap fw-bold fs-5 text-danger">
										{formatINR(breakdown.totalOnRoad)}
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<div className="d-flex flex-wrap gap-2">
						<Link
							to={`/emi-calculator/${bike.model}`}
							className="btn btn-danger rounded-5 flex-grow-1 flex-sm-grow-0"
						>
							Calculate EMI for {bike.model}
						</Link>
						<Link
							to={`/compare/${bike.model}/Hunter 350`}
							className="btn btn-outline-dark rounded-5 flex-grow-1 flex-sm-grow-0"
						>
							Compare with Another Bike
						</Link>
					</div>
				</div>
			</div>
			<VariantPrice bike={bike} onRoadPrice={breakdown.totalOnRoad} />
		</>
	);
};

export default ShowOnRoadPrice;
