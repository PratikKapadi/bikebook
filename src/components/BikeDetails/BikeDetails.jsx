import { Link, useParams } from "react-router-dom";
import bikes from "../../database/bikes_data";
import { convertCurrencyToInt, locateBike } from "../../models/bikes";
import SeoMeta from "../SeoMeta";
import BikeFeatures from "./BikeFeatures";
import BikeName from "./BikeName";
import BikeReviews from "./BikeReviews";
import BikeSpecs from "./BikeSpecs";

const BikeDetails = () => {
	const { model } = useParams();
	const bike = locateBike(bikes, model);

	if (!bike) {
		return (
			<div className="container my-5 text-center">
				<SeoMeta
					title="Vehicle Not Found | BikeBook"
					description="The requested bike or scooter could not be found in the BikeBook catalog."
				/>
				<div className="card border-0 shadow-sm rounded-4 p-5">
					<h1 className="h3 fw-bold mb-2">Vehicle Not Found</h1>
					<p className="text-muted mb-3">
						We could not find details for &ldquo;{model}&rdquo;.
					</p>
					<Link to="/brand" className="btn btn-danger rounded-5 mx-auto px-4">
						Browse All Brands
					</Link>
				</div>
			</div>
		);
	}

	const reviews = bike.customer_review?.reviews || [];
	const avgRating =
		reviews.length > 0
			? Number(
					(
						reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
						reviews.length
					).toFixed(1)
			  )
			: 4.5;

	const productJsonLd = {
		"@context": "https://schema.org",
		"@type": "Product",
		name: `${bike.brand} ${bike.model}`,
		brand: {
			"@type": "Brand",
			name: bike.brand,
		},
		category: bike.type,
		description: bike.description,
		image: bike.imageURL,
		offers: {
			"@type": "Offer",
			priceCurrency: "INR",
			price: convertCurrencyToInt(bike.price),
			availability: "https://schema.org/InStock",
		},
		...(reviews.length > 0 && {
			aggregateRating: {
				"@type": "AggregateRating",
				ratingValue: avgRating,
				reviewCount: reviews.length,
			},
		}),
	};

	return (
		<div className="container">
			<SeoMeta
				title={`${bike.brand} ${bike.model} Price, Specs, Mileage & Reviews | BikeBook`}
				description={`${bike.brand} ${bike.model} (${bike.type}) priced at ${bike.price} ex-showroom. Check ${bike.specifications?.Engine} engine specs, ${bike.specifications?.Mileage} mileage, features, and reviews on BikeBook.`}
				keywords={`${bike.brand}, ${bike.model}, ${bike.brand} ${bike.model} price, ${bike.brand} ${bike.model} specs, ${bike.type}`}
				image={bike.imageURL}
				canonicalPath={`/bike/${encodeURIComponent(bike.model)}`}
				ogType="product"
				jsonLd={productJsonLd}
			/>
			<BikeName bike={bike} />
			<BikeSpecs specs={bike.specifications} />
			<BikeFeatures feature={bike.features} />
			<BikeReviews reviews={reviews} />
		</div>
	);
};

export default BikeDetails;
