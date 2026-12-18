import React from "react";
import { formatINR } from "../../models/bikes";

const VariantPrice = ({ onRoadPrice, bike }) => {
	const variants = [
		{ label: "Top", delta: 10000 },
		{ label: "Middle", delta: 5000 },
		{ label: "Bottom", delta: 0 },
	];

	return (
		<div className="container mt-5 table-responsive">
			<table className="table w-100 table-striped-columns">
				<thead>
					<tr>
						<th>Variant</th>
						<th>Price</th>
						<th>Specification</th>
					</tr>
				</thead>
				<tbody>
					{variants.map(({ label, delta }) => (
						<tr key={label}>
							<td>
								{bike.brand} {bike.model} {label}
							</td>
							<td>
								{formatINR(onRoadPrice + delta)}
								<br />
								<small className="text-muted">*On Road Price</small>
							</td>
							<td>
								Brake: {bike.specifications.Brake_Type}, Power:{" "}
								{bike.specifications.Max_Power}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default VariantPrice;
