import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaExchangeAlt } from "react-icons/fa";
import bikes from "../../database/bikes_data";
import { bikeByBrand, brandList, locateBike } from "../../models/bikes";
import SeoMeta from "../SeoMeta";
import BikeComDetails from "./BikeComDetails";

const BikeComparison = () => {
  const { model1, model2 } = useParams();
  const navigate = useNavigate();

  const defaultBike1 = useMemo(
    () => locateBike(bikes, model1) || bikes[0],
    [model1]
  );
  const defaultBike2 = useMemo(
    () => locateBike(bikes, model2) || bikes[1] || bikes[0],
    [model2]
  );

  const brands = useMemo(() => brandList(bikes), []);

  const [brand1, setBrand1] = useState(defaultBike1.brand);
  const [selectedModel1, setSelectedModel1] = useState(defaultBike1.model);
  const [brand2, setBrand2] = useState(defaultBike2.brand);
  const [selectedModel2, setSelectedModel2] = useState(defaultBike2.model);

  useEffect(() => {
    const matched1 = locateBike(bikes, model1);
    const matched2 = locateBike(bikes, model2);
    if (matched1) {
      setBrand1(matched1.brand);
      setSelectedModel1(matched1.model);
    }
    if (matched2) {
      setBrand2(matched2.brand);
      setSelectedModel2(matched2.model);
    }
  }, [model1, model2]);

  const modelsForBrand1 = useMemo(() => bikeByBrand(brand1, bikes), [brand1]);
  const modelsForBrand2 = useMemo(() => bikeByBrand(brand2, bikes), [brand2]);

  const bike1 = useMemo(
    () => locateBike(bikes, selectedModel1) || modelsForBrand1[0] || bikes[0],
    [selectedModel1, modelsForBrand1]
  );
  const bike2 = useMemo(
    () => locateBike(bikes, selectedModel2) || modelsForBrand2[0] || bikes[1],
    [selectedModel2, modelsForBrand2]
  );

  const syncCompareRoute = (nextModel1, nextModel2) => {
    navigate(`/compare/${encodeURIComponent(nextModel1)}/${encodeURIComponent(nextModel2)}`, {
      replace: true,
    });
  };

  const handleBrand1Change = (e) => {
    const nextBrand = e.target.value;
    setBrand1(nextBrand);
    const list = bikeByBrand(nextBrand, bikes);
    if (list.length > 0) {
      setSelectedModel1(list[0].model);
      syncCompareRoute(list[0].model, bike2.model);
    }
  };

  const handleModel1Change = (e) => {
    const nextModel = e.target.value;
    setSelectedModel1(nextModel);
    syncCompareRoute(nextModel, bike2.model);
  };

  const handleBrand2Change = (e) => {
    const nextBrand = e.target.value;
    setBrand2(nextBrand);
    const list = bikeByBrand(nextBrand, bikes);
    if (list.length > 0) {
      setSelectedModel2(list[0].model);
      syncCompareRoute(bike1.model, list[0].model);
    }
  };

  const handleModel2Change = (e) => {
    const nextModel = e.target.value;
    setSelectedModel2(nextModel);
    syncCompareRoute(bike1.model, nextModel);
  };

  const handleSwap = () => {
    setBrand1(bike2.brand);
    setSelectedModel1(bike2.model);
    setBrand2(bike1.brand);
    setSelectedModel2(bike1.model);
    syncCompareRoute(bike2.model, bike1.model);
  };

  return (
    <div className="container my-4">
      <SeoMeta
        title={`${bike1.brand} ${bike1.model} vs ${bike2.brand} ${bike2.model} Comparison | BikeBook`}
        description={`Compare ${bike1.brand} ${bike1.model} (${bike1.price}) vs ${bike2.brand} ${bike2.model} (${bike2.price}) side by side on price, engine specs, mileage, and features.`}
        keywords={`${bike1.model} vs ${bike2.model}, bike comparison, compare bikes India`}
        image={bike1.imageURL}
        canonicalPath={
          model1 && model2
            ? `/compare/${encodeURIComponent(bike1.model)}/${encodeURIComponent(
                bike2.model
              )}`
            : "/compare"
        }
      />
      <div className="mb-3">
        <h1 className="h2 fw-bold mb-1">
          {bike1.brand} {bike1.model} vs {bike2.brand} {bike2.model}
        </h1>
        <p className="text-muted mb-0">
          Select any two bikes, scooters, or electric two-wheelers to compare prices, specifications, and features side by side.
        </p>
      </div>

      <div
        className="card border-0 rounded-4 p-3 p-md-4 mb-4 shadow-sm"
        style={{ backgroundColor: "#DCDADA" }}
      >
        <div className="row g-3 align-items-end">
          <div className="col-12 col-lg-5">
            <label className="form-label fw-bold">First Vehicle</label>
            <div className="row g-2">
              <div className="col-12 col-sm-5">
                <select
                  className="form-select rounded-3"
                  aria-label="First Vehicle Brand"
                  value={brand1}
                  onChange={handleBrand1Change}
                >
                  {brands.map((brand) => (
                    <option key={`b1-${brand}`} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-sm-7">
                <select
                  className="form-select rounded-3"
                  aria-label="First Vehicle Model"
                  value={bike1.model}
                  onChange={handleModel1Change}
                >
                  {modelsForBrand1.map((item) => (
                    <option key={`m1-${item.model}`} value={item.model}>
                      {item.model} ({item.price})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-2 text-center">
            <button
              type="button"
              className="btn btn-danger rounded-5 px-3"
              onClick={handleSwap}
              title="Swap vehicles"
            >
              <FaExchangeAlt className="me-1" /> Swap
            </button>
          </div>

          <div className="col-12 col-lg-5">
            <label className="form-label fw-bold">Second Vehicle</label>
            <div className="row g-2">
              <div className="col-12 col-sm-5">
                <select
                  className="form-select rounded-3"
                  aria-label="Second Vehicle Brand"
                  value={brand2}
                  onChange={handleBrand2Change}
                >
                  {brands.map((brand) => (
                    <option key={`b2-${brand}`} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-sm-7">
                <select
                  className="form-select rounded-3"
                  aria-label="Second Vehicle Model"
                  value={bike2.model}
                  onChange={handleModel2Change}
                >
                  {modelsForBrand2.map((item) => (
                    <option key={`m2-${item.model}`} value={item.model}>
                      {item.model} ({item.price})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BikeComDetails bike1={bike1} bike2={bike2} />
    </div>
  );
};

export default BikeComparison;
