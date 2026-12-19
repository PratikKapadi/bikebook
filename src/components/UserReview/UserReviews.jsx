import React, { useMemo, useState } from "react";
import UserReviewCart from "./UserReviewCart";
import indianReviewsByModel from "../../database/indian_reviews";

const PAGE_SIZE = 6;

const UserReviews = () => {
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

	const allReviews = useMemo(() => {
		const entries = Object.entries(indianReviewsByModel);
		const maxLen = Math.max(0, ...entries.map(([, list]) => list.length));
		const interleaved = [];
		for (let i = 0; i < maxLen; i++) {
			for (const [model, list] of entries) {
				if (list[i]) {
					interleaved.push({ ...list[i], model });
				}
			}
		}
		return interleaved;
	}, []);

	const visibleReviews = allReviews.slice(0, visibleCount);
	const remaining = allReviews.length - visibleCount;

	return (
		<div className="container my-5">
			<div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-4">
				<h4 className="fw-bold mb-0">User Reviews</h4>
				<small className="text-muted">
					Showing {visibleReviews.length.toLocaleString("en-IN")} of{" "}
					{allReviews.length.toLocaleString("en-IN")} rider reviews across India
				</small>
			</div>
			<div className="row g-4">
				{visibleReviews.map((review, index) => (
					<div
						className="col-12 col-md-6"
						key={`${review.model}-${review.name}-${index}`}
					>
						<UserReviewCart review={review} />
					</div>
				))}
			</div>
			{allReviews.length > PAGE_SIZE && (
				<div className="text-center mt-4 d-flex justify-content-center gap-2 flex-wrap">
					{remaining > 0 && (
						<button
							type="button"
							className="btn btn-danger rounded-5 px-4"
							onClick={() =>
								setVisibleCount((prev) =>
									Math.min(prev + PAGE_SIZE, allReviews.length)
								)
							}
						>
							Load More Reviews ({remaining.toLocaleString("en-IN")} left)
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

export default UserReviews;
