import React from "react";
import { Link } from "react-router-dom";
import { FaRegTrashAlt } from "react-icons/fa";
import { Rating } from "react-simple-star-rating";

const BikeCard = ({ bike, badgeText, rating, onRemove }) => {
  const encodedModel = encodeURIComponent(bike.model);

  return (
    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden bikebook-card">
      <Link
        to={`/bike/${encodedModel}`}
        className="position-relative bg-white p-3 text-center d-block text-decoration-none overflow-hidden"
      >
        <span
          className="badge bg-danger position-absolute"
          style={{ top: "12px", left: "12px", zIndex: 2 }}
        >
          {badgeText || bike.type}
        </span>
        <span
          className="badge bg-dark position-absolute"
          style={{ top: "12px", right: "12px", zIndex: 2 }}
        >
          {badgeText ? bike.type : bike.year}
        </span>
        <img
          src={bike.imageURL}
          className="img-fluid bikebook-card-img"
          alt={`${bike.brand} ${bike.model}`}
        />
      </Link>

      <div className="card-body d-flex flex-column">
        <Link
          to={`/bike/${encodedModel}`}
          className="text-decoration-none text-dark"
        >
          <h5 className="card-title fw-bold mb-1">
            {bike.brand} {bike.model}
          </h5>
        </Link>

        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="fw-bold fs-5 text-danger">
            {bike.price}
            <small className="text-muted fw-normal fs-6 ms-1">*Ex-showroom</small>
          </span>
          {rating !== undefined && (
            <Rating initialValue={rating} size={18} readonly allowFraction />
          )}
        </div>

        <div className="d-flex flex-wrap gap-1 mb-3">
          <span className="badge text-bg-light border">
            {bike.specifications?.Engine}
          </span>
          <span className="badge text-bg-light border">
            {bike.specifications?.Mileage}
          </span>
          <span className="badge text-bg-light border">
            {bike.specifications?.Fuel_Type}
          </span>
        </div>

        <div className="mt-auto d-flex flex-wrap gap-2">
          <Link
            to={`/bike/${encodedModel}`}
            className="btn btn-dark btn-sm rounded-5 flex-grow-1"
          >
            Details
          </Link>
          <Link
            to={`/OnRoadPrice/${encodedModel}`}
            className="btn btn-outline-danger btn-sm rounded-5"
          >
            On-Road
          </Link>
          <Link
            to={`/emi-calculator/${encodedModel}`}
            className="btn btn-outline-secondary btn-sm rounded-5"
          >
            EMI
          </Link>
          {onRemove && (
            <button
              type="button"
              className="btn btn-outline-danger btn-sm rounded-5"
              onClick={() => onRemove(bike)}
              aria-label={`Remove ${bike.model} from wishlist`}
            >
              <FaRegTrashAlt />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BikeCard;
