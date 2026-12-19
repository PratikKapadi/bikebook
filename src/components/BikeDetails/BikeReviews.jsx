import React, { useState, useEffect } from "react";
import ReviewCart from "./ReviewCart";

const PAGE_SIZE = 6;

const BikeReviews = ({ reviews = [] }) => {
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

	useEffect(() => {
		setVisibleCount(PAGE_SIZE);
	}, [reviews]);

	const avgRating =
		reviews.length > 0
			? (
					reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
					reviews.length
			  ).toFixed(1)
			: null;

	const visibleReviews = reviews.slice(0, visibleCount);
	const remaining = reviews.length - visibleCount;

	return (
		<div className="container my-4">
			<div className="text-center my-4">
				<h2 className="fw-bold mb-1">Customer Reviews</h2>
				{reviews.length > 0 && (
					<p className="text-muted mb-0">
						{avgRating} / 5 average from {reviews.length.toLocaleString("en-IN")}{" "}
						rider reviews
					</p>
				)}
			</div>
			<div className="row g-4">
				{visibleReviews.map((review, index) => (
					<div className="col-12 col-md-6" key={`${review.name}-${index}`}>
						<ReviewCart review={review} />
					</div>
				))}
			</div>
			{reviews.length > PAGE_SIZE && (
				<div className="text-center mt-4 d-flex justify-content-center gap-2 flex-wrap">
					{remaining > 0 && (
						<button
							type="button"
							className="btn btn-danger rounded-5 px-4"
							onClick={() =>
								setVisibleCount((prev) =>
									Math.min(prev + PAGE_SIZE, reviews.length)
								)
							}
						>
							Show More Reviews ({remaining} left)
						</button>
					)}
					{visibleCount > PAGE_SIZE && (
						<button
							type="button"
							className="btn btn-outline-secondary rounded-5 px-4"
							onClick={() => setVisibleCount(PAGE_SIZE)}
						>
							Show Less
						</button>
					)}
				</div>
			)}
		</div>
	);
};

export default BikeReviews;
