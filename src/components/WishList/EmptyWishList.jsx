import React from "react";
import { Link } from "react-router-dom";
import { FaExchangeAlt, FaHome, FaStar } from "react-icons/fa";

const EmptyWishList = () => {
	return (
		<div className="container my-5">
			<div className="row justify-content-center">
				<div className="col-12 col-md-8 col-lg-6">
					<div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 text-center bg-white">
						<img
							src="/asset/images/Bike/empty.png"
							alt="Empty Wishlist"
							className="img-fluid mx-auto mb-3"
							style={{ maxHeight: "220px", objectFit: "contain" }}
						/>

						<h2 className="fw-bold mb-2">Your Wishlist is Empty</h2>
						<p className="text-muted mb-4">
							Tap the heart icon on any bike, scooter, or electric ride to save it here for quick comparison and EMI planning.
						</p>

						<div className="d-flex flex-wrap justify-content-center gap-2">
							<Link to="/" className="btn btn-danger rounded-5 px-4 fw-semibold">
								<FaHome className="me-1" /> Go To Home
							</Link>
							<Link
								to="/ourchoices"
								className="btn btn-dark rounded-5 px-4 fw-semibold"
							>
								<FaStar className="me-1" /> Explore Our Choices
							</Link>
							<Link
								to="/compare"
								className="btn btn-outline-secondary rounded-5 px-4"
							>
								<FaExchangeAlt className="me-1" /> Compare Bikes
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default EmptyWishList;
