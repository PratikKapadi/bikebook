import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaCalculator, FaMotorcycle } from "react-icons/fa";
import bikes from "../../database/bikes_data";
import cityCharges from "../../database/city_charges";
import {
  bikeByBrand,
  brandList,
  calculateEmi,
  calculateOnRoadEstimate,
  citiesByState,
  convertCurrencyToInt,
  formatINR,
  locateBike,
  locateCity,
  stateList,
} from "../../models/bikes";
import SeoMeta from "../SeoMeta";
import "./EmiCalculator.css";

const TENURE_PRESETS = [12, 24, 36, 48, 60];
const DOWN_PAYMENT_PRESETS = [10, 20, 30];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const EmiCalculator = () => {
  const { model } = useParams();
  const initialBike = useMemo(() => locateBike(bikes, model) || bikes[0], [model]);

  const brands = useMemo(() => brandList(bikes), []);
  const states = useMemo(() => stateList(cityCharges), []);

  const [selectedBrand, setSelectedBrand] = useState(initialBike.brand);
  const [selectedModel, setSelectedModel] = useState(initialBike.model);
  const [priceType, setPriceType] = useState("exShowroom");
  const [selectedState, setSelectedState] = useState(cityCharges[0].state);
  const [selectedCity, setSelectedCity] = useState(cityCharges[0].city);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenureMonths, setTenureMonths] = useState(36);

  useEffect(() => {
    const matchedBike = locateBike(bikes, model);
    if (matchedBike) {
      setSelectedBrand(matchedBike.brand);
      setSelectedModel(matchedBike.model);
    }
  }, [model]);

  const brandModels = useMemo(
    () => bikeByBrand(selectedBrand, bikes),
    [selectedBrand]
  );

  const activeBike = useMemo(
    () => locateBike(bikes, selectedModel) || brandModels[0] || bikes[0],
    [selectedModel, brandModels]
  );

  const stateCities = useMemo(
    () => citiesByState(selectedState, cityCharges),
    [selectedState]
  );

  const activeCityData = useMemo(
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

  const vehiclePrice = useMemo(() => {
    if (priceType === "onRoad") {
      return calculateOnRoadEstimate(activeBike, activeCityData);
    }
    return convertCurrencyToInt(activeBike.price);
  }, [activeBike, activeCityData, priceType]);

  const downPaymentAmount = Math.round((vehiclePrice * downPaymentPercent) / 100);
  const loanPrincipal = Math.max(0, vehiclePrice - downPaymentAmount);

  const { monthlyEmi, totalInterest, totalPayable } = useMemo(
    () => calculateEmi(loanPrincipal, interestRate, tenureMonths),
    [loanPrincipal, interestRate, tenureMonths]
  );

  const principalShare =
    totalPayable > 0 ? Math.round((loanPrincipal / totalPayable) * 100) : 100;
  const interestShare = 100 - principalShare;

  const handleBrandChange = (e) => {
    const nextBrand = e.target.value;
    setSelectedBrand(nextBrand);
    const modelsForBrand = bikeByBrand(nextBrand, bikes);
    if (modelsForBrand.length > 0) {
      setSelectedModel(modelsForBrand[0].model);
    }
  };

  const handleDownPaymentAmountChange = (e) => {
    const raw = Number(e.target.value) || 0;
    const clampedAmount = clamp(raw, 0, vehiclePrice);
    const nextPercent = vehiclePrice > 0 ? (clampedAmount / vehiclePrice) * 100 : 0;
    setDownPaymentPercent(Number(nextPercent.toFixed(1)));
  };

  return (
    <div className="container my-4">
      <SeoMeta
        title={`${activeBike.brand} ${activeBike.model} EMI Calculator | BikeBook`}
        description={`Calculate monthly EMI for ${activeBike.brand} ${activeBike.model} (${activeBike.price}) with custom down payment, interest rate, and loan tenure on BikeBook.`}
        keywords={`${activeBike.brand} ${activeBike.model} EMI, bike loan calculator, two wheeler EMI calculator`}
        image={activeBike.imageURL}
        canonicalPath={
          model
            ? `/emi-calculator/${encodeURIComponent(activeBike.model)}`
            : "/emi-calculator"
        }
      />
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h1 className="h2 fw-bold mb-1">
            <FaCalculator className="text-danger me-2" />
            Bike EMI Calculator
          </h1>
          <p className="text-muted mb-0">
            Estimate your monthly two-wheeler loan EMI based on price, down payment, interest rate, and tenure.
          </p>
        </div>
        <Link
          to={`/bike/${activeBike.model}`}
          className="btn btn-outline-danger rounded-5 align-self-start"
        >
          <FaMotorcycle className="me-2" />
          View {activeBike.model}
        </Link>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 emi-hero-card">
            <h5 className="fw-bold mb-3">1. Choose Bike &amp; Price Type</h5>

            <div className="row g-3 mb-3">
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold" htmlFor="emi-brand">
                  Brand
                </label>
                <select
                  id="emi-brand"
                  className="form-select rounded-3"
                  value={selectedBrand}
                  onChange={handleBrandChange}
                >
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold" htmlFor="emi-model">
                  Model
                </label>
                <select
                  id="emi-model"
                  className="form-select rounded-3"
                  value={activeBike.model}
                  onChange={(e) => setSelectedModel(e.target.value)}
                >
                  {brandModels.map((item) => (
                    <option key={item.model} value={item.model}>
                      {item.model} ({item.price})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row g-3 align-items-end mb-4">
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold d-block">Price Basis</label>
                <div className="btn-group w-100" role="group" aria-label="Price basis">
                  <button
                    type="button"
                    className={`btn ${
                      priceType === "exShowroom" ? "btn-danger" : "btn-light border"
                    }`}
                    onClick={() => setPriceType("exShowroom")}
                  >
                    Ex-Showroom
                  </button>
                  <button
                    type="button"
                    className={`btn ${
                      priceType === "onRoad" ? "btn-danger" : "btn-light border"
                    }`}
                    onClick={() => setPriceType("onRoad")}
                  >
                    On-Road (Est.)
                  </button>
                </div>
              </div>

              {priceType === "onRoad" && (
                <>
                  <div className="col-12 col-sm-6 col-md-3">
                    <label className="form-label fw-semibold" htmlFor="emi-state">
                      State
                    </label>
                    <select
                      id="emi-state"
                      className="form-select rounded-3"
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
                  <div className="col-12 col-sm-6 col-md-3">
                    <label className="form-label fw-semibold" htmlFor="emi-city">
                      City
                    </label>
                    <select
                      id="emi-city"
                      className="form-select rounded-3"
                      value={activeCityData.city}
                      onChange={(e) => setSelectedCity(e.target.value)}
                    >
                      {stateCities.map((entry) => (
                        <option key={entry.city} value={entry.city}>
                          {entry.city}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>

            <h5 className="fw-bold mb-3">2. Customize Loan Terms</h5>

            {/* Down Payment */}
            <div className="bg-white rounded-3 p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2 gap-2 flex-wrap">
                <label className="form-label fw-semibold mb-0" htmlFor="emi-downpayment">
                  Down Payment ({downPaymentPercent.toFixed(0)}%)
                </label>
                <div className="d-flex flex-wrap align-items-center gap-2">
                  {DOWN_PAYMENT_PRESETS.map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      className={`btn btn-sm rounded-5 ${
                        Math.round(downPaymentPercent) === pct
                          ? "btn-danger"
                          : "btn-outline-secondary"
                      }`}
                      onClick={() => setDownPaymentPercent(pct)}
                    >
                      {pct}%
                    </button>
                  ))}
                  <input
                    id="emi-downpayment"
                    type="number"
                    className="form-control form-control-sm text-end fw-semibold"
                    style={{ width: "110px", maxWidth: "100%" }}
                    min={0}
                    max={vehiclePrice}
                    step={1000}
                    value={downPaymentAmount}
                    onChange={handleDownPaymentAmountChange}
                  />
                </div>
              </div>
              <input
                type="range"
                className="form-range emi-slider"
                min={0}
                max={80}
                step={1}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                aria-label="Down Payment Percentage"
              />
              <div className="d-flex justify-content-between text-muted small">
                <span>₹0 (0%)</span>
                <span>{formatINR(vehiclePrice * 0.8)} (80%)</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="bg-white rounded-3 p-3 mb-3">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <label className="form-label fw-semibold mb-0" htmlFor="emi-rate">
                  Interest Rate (% p.a.)
                </label>
                <div className="input-group input-group-sm" style={{ width: "120px" }}>
                  <input
                    id="emi-rate"
                    type="number"
                    className="form-control text-end fw-semibold"
                    min={5}
                    max={24}
                    step={0.25}
                    value={interestRate}
                    onChange={(e) =>
                      setInterestRate(clamp(Number(e.target.value) || 0, 5, 24))
                    }
                  />
                  <span className="input-group-text">%</span>
                </div>
              </div>
              <input
                type="range"
                className="form-range emi-slider"
                min={6}
                max={20}
                step={0.25}
                value={clamp(interestRate, 6, 20)}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                aria-label="Annual Interest Rate"
              />
              <div className="d-flex justify-content-between text-muted small">
                <span>6% p.a.</span>
                <span>20% p.a.</span>
              </div>
            </div>

            {/* Tenure */}
            <div className="bg-white rounded-3 p-3">
              <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                <label className="form-label fw-semibold mb-0" htmlFor="emi-tenure">
                  Loan Tenure ({tenureMonths} Months)
                </label>
                <div className="d-flex flex-wrap gap-1">
                  {TENURE_PRESETS.map((months) => (
                    <button
                      key={months}
                      type="button"
                      className={`btn btn-sm rounded-5 emi-tenure-btn ${
                        tenureMonths === months
                          ? "btn-danger"
                          : "btn-outline-secondary"
                      }`}
                      onClick={() => setTenureMonths(months)}
                    >
                      {months}m
                    </button>
                  ))}
                </div>
              </div>
              <input
                id="emi-tenure"
                type="range"
                className="form-range emi-slider"
                min={6}
                max={60}
                step={6}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                aria-label="Loan Tenure in Months"
              />
              <div className="d-flex justify-content-between text-muted small">
                <span>6 Months</span>
                <span>60 Months</span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow rounded-4 p-3 p-md-4 h-100 emi-summary-card">
            <div className="text-center bg-white rounded-4 p-3 mb-3">
              <img
                src={activeBike.imageURL}
                alt={`${activeBike.brand} ${activeBike.model}`}
                className="img-fluid emi-bike-preview"
              />
              <h5 className="text-dark fw-bold mt-2 mb-0">
                {activeBike.brand} {activeBike.model}
              </h5>
              <small className="text-muted">
                {activeBike.type} • {activeBike.specifications?.Engine} • {activeBike.year}
              </small>
            </div>

            <div className="text-center py-3 border-bottom border-secondary">
              <p className="text-light opacity-75 mb-1">Estimated Monthly EMI</p>
              <h2 className="h1 fw-bold mb-0 emi-amount" style={{ color: "#ffe700" }}>
                {formatINR(monthlyEmi)}
                <span className="fs-6 fw-normal text-light opacity-75"> / month</span>
              </h2>
              <small className="text-light opacity-75">
                for {tenureMonths} months @ {interestRate}% p.a.
              </small>
            </div>

            <div className="mt-3 flex-grow-1">
              <div className="d-flex justify-content-between gap-2 py-2 border-bottom border-secondary">
                <span className="opacity-75">
                  {priceType === "onRoad"
                    ? `Est. On-Road (${selectedCity})`
                    : "Ex-Showroom Price"}
                </span>
                <span className="fw-semibold text-end text-nowrap">{formatINR(vehiclePrice)}</span>
              </div>
              <div className="d-flex justify-content-between gap-2 py-2 border-bottom border-secondary">
                <span className="opacity-75">Down Payment</span>
                <span className="fw-semibold text-end text-nowrap">- {formatINR(downPaymentAmount)}</span>
              </div>
              <div className="d-flex justify-content-between gap-2 py-2 border-bottom border-secondary">
                <span className="opacity-75">Loan Amount (Principal)</span>
                <span className="fw-semibold text-end text-nowrap">{formatINR(loanPrincipal)}</span>
              </div>
              <div className="d-flex justify-content-between gap-2 py-2 border-bottom border-secondary">
                <span className="opacity-75">Total Interest Payable</span>
                <span className="fw-semibold text-warning text-end text-nowrap">{formatINR(totalInterest)}</span>
              </div>
              <div className="d-flex justify-content-between gap-2 py-2">
                <span className="fw-bold">Total Loan Payable</span>
                <span className="fw-bold text-end text-nowrap">{formatINR(totalPayable)}</span>
              </div>

              <div className="mt-3">
                <div className="d-flex justify-content-between small mb-1">
                  <span>Principal ({principalShare}%)</span>
                  <span>Interest ({interestShare}%)</span>
                </div>
                <div className="progress" style={{ height: "10px" }}>
                  <div
                    className="progress-bar bg-light"
                    role="progressbar"
                    style={{ width: `${principalShare}%` }}
                    aria-valuenow={principalShare}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                  <div
                    className="progress-bar bg-danger"
                    role="progressbar"
                    style={{ width: `${interestShare}%` }}
                    aria-valuenow={interestShare}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>
              </div>
            </div>

            <div className="d-grid gap-2 mt-4">
              <Link
                to={`/OnRoadPrice/${activeBike.model}`}
                className="btn btn-danger rounded-5 fw-semibold"
              >
                Check City On-Road Price
              </Link>
              <Link
                to={`/bike/${activeBike.model}`}
                className="btn btn-outline-light rounded-5"
              >
                Full Specifications &amp; Reviews
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmiCalculator;
