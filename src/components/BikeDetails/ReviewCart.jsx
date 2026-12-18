import React from "react";
import { FaUser } from "react-icons/fa";
import { Rating } from "react-simple-star-rating";

const ReviewCart = ({ review }) => {
	return (
		<div className="card border-0 shadow-sm rounded-4 overflow-hidden bikebook-card h-100">
			<div
				className="card-body p-4 d-flex flex-column justify-content-between"
				style={{ background: "#4a4946", color: "#fff" }}
			>
				<div>
					<div className="d-flex align-items-center justify-content-between gap-2 mb-3">
						<div className="d-flex align-items-center gap-3">
							<div
								className="rounded-circle bg-danger d-flex align-items-center justify-content-center flex-shrink-0"
								style={{ width: "44px", height: "44px" }}
							>
								<FaUser size={18} color="#fff" />
							</div>
							<div>
								<h6 className="card-title fw-bold mb-0">{review.name}</h6>
								<small className="text-light opacity-75">Verified Rider</small>
							</div>
						</div>
						<Rating
							initialValue={review.rating}
							fillColor="#ffe700"
							size={20}
							allowFraction
							readonly
						/>
					</div>
					<hr className="border-secondary my-2" />
					<p className="card-text text-light opacity-90 mb-0">
						&ldquo;{review.comment}&rdquo;
					</p>
				</div>
			</div>
		</div>
	);
};

export default ReviewCart;
