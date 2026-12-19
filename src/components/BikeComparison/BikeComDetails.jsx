import React from "react";
import { Link } from "react-router-dom";

const formatAttributeLabel = (key) =>
  key === "Stant_Alarm"
    ? "Stand Alarm"
    : key.replace(/_/g, " ").replace(/\bno of\b/i, "No. of");

const mergeOrderedKeys = (obj1 = {}, obj2 = {}) => {
  const keys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);
  return Array.from(keys);
};

const BikeComDetails = ({ bike1, bike2 }) => {
  const specKeys = mergeOrderedKeys(bike1.specifications, bike2.specifications);
  const featureKeys = mergeOrderedKeys(bike1.features, bike2.features);

  const renderHeaderCard = (bike) => (
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
        <div className="bg-white p-3 text-center">
          <img
            src={bike.imageURL}
            alt={`${bike.brand} ${bike.model}`}
            className="img-fluid"
            style={{ maxHeight: "220px", objectFit: "contain" }}
          />
        </div>
        <div className="card-body d-flex flex-column justify-content-between" style={{ backgroundColor: "#4a4946", color: "#fff" }}>
          <div>
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="badge bg-danger">{bike.type}</span>
              <small className="opacity-75">{bike.year}</small>
            </div>
            <h5 className="fw-bold mb-1">
              {bike.brand} {bike.model}
            </h5>
            <h5 className="fw-bold mb-0" style={{ color: "#ffe700" }}>
              {bike.price}.00{" "}
              <small className="fw-normal text-light opacity-75 fs-6">
                *Ex-showroom
              </small>
            </h5>
          </div>
          <div className="d-flex flex-wrap gap-2 mt-3">
            <Link
              to={`/bike/${bike.model}`}
              className="btn btn-sm btn-outline-light rounded-5"
            >
              Details
            </Link>
            <Link
              to={`/OnRoadPrice/${bike.model}`}
              className="btn btn-sm btn-danger rounded-5"
            >
              On-Road Price
            </Link>
            <Link
              to={`/emi-calculator/${bike.model}`}
              className="btn btn-sm btn-light rounded-5"
            >
              Calculate EMI
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="row g-3 mt-2">
        {renderHeaderCard(bike1)}
        {renderHeaderCard(bike2)}
      </div>

      <div className="table-responsive mt-4 rounded-4 shadow-sm border">
        <table
          className="table table-light table-striped table-hover mb-0 align-middle"
          style={{ minWidth: "540px" }}
        >
          <thead className="table-dark">
            <tr>
              <th style={{ width: "30%" }}>Attribute</th>
              <th style={{ width: "35%" }}>
                {bike1.brand} {bike1.model}
              </th>
              <th style={{ width: "35%" }}>
                {bike2.brand} {bike2.model}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={3} className="fw-bold text-center table-secondary">
                Overview
              </td>
            </tr>
            <tr>
              <td className="fw-semibold">Brand</td>
              <td>{bike1.brand}</td>
              <td>{bike2.brand}</td>
            </tr>
            <tr>
              <td className="fw-semibold">Category</td>
              <td>{bike1.type}</td>
              <td>{bike2.type}</td>
            </tr>
            <tr>
              <td className="fw-semibold">Ex-Showroom Price</td>
              <td className="fw-bold text-danger">{bike1.price}.00</td>
              <td className="fw-bold text-danger">{bike2.price}.00</td>
            </tr>

            <tr>
              <td colSpan={3} className="fw-bold text-center table-secondary">
                Specifications
              </td>
            </tr>
            {specKeys.map((key) => (
              <tr key={`spec-${key}`}>
                <td className="fw-semibold">{formatAttributeLabel(key)}</td>
                <td>{bike1.specifications?.[key] ?? "N/A"}</td>
                <td>{bike2.specifications?.[key] ?? "N/A"}</td>
              </tr>
            ))}

            <tr>
              <td colSpan={3} className="fw-bold text-center table-secondary">
                Features
              </td>
            </tr>
            {featureKeys.map((key) => (
              <tr key={`feat-${key}`}>
                <td className="fw-semibold">{formatAttributeLabel(key)}</td>
                <td>{bike1.features?.[key] ?? "N/A"}</td>
                <td>{bike2.features?.[key] ?? "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default BikeComDetails;
