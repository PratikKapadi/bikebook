import React from "react";

const formatFeatureLabel = (key) =>
	key === "Stant_Alarm" ? "Stand Alarm" : key.replace(/_/g, " ");

const BikeFeatures = ({ feature }) => {
	return (
		<div className="my-4">
			<h2 className="fw-bold mb-3">Features</h2>
			<div
				className="rounded-4 p-3 p-md-4 w-100 shadow-sm"
				style={{ background: "#DCDADA" }}
			>
				<div className="row g-2">
					{Object.entries(feature).map(([key, value]) => (
						<div className="col-12 col-md-6" key={key}>
							<div className="bg-white rounded-3 px-3 py-2 d-flex justify-content-between align-items-center gap-2 shadow-sm h-100">
								<span className="text-muted small">{formatFeatureLabel(key)}</span>
								<span className="fw-semibold text-dark text-end small" style={{ overflowWrap: "anywhere" }}>
									{value}
								</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default BikeFeatures;
