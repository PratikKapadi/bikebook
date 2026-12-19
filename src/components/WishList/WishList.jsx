import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaExchangeAlt, FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import { WishlistContext } from "../../App";
import BikeCard from "../BrandBikes/BikeCard";
import SeoMeta from "../SeoMeta";
import EmptyWishList from "./EmptyWishList";

const WishList = () => {
	const { wishlist, removeFromWishlist, clearWishlist } =
		useContext(WishlistContext);

	const seoTag = (
		<SeoMeta
			title={`My Wishlist (${wishlist.length}) | BikeBook`}
			description="View your shortlisted bikes, scooters, and electric two-wheelers on BikeBook. Compare saved models, check city on-road prices, and plan EMI."
			canonicalPath="/wishlist"
		/>
	);

	if (wishlist.length === 0) {
		return (
			<>
				{seoTag}
				<EmptyWishList />
			</>
		);
	}

	const handleRemove = (item) => {
		removeFromWishlist(item);
		toast.success(`Removed ${item.brand} ${item.model} from wishlist`, {
			theme: "dark",
		});
	};

	const handleClearAll = () => {
		clearWishlist();
		toast.info("Wishlist cleared", { theme: "dark" });
	};

	return (
		<div className="container my-4">
			{seoTag}
			<div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
				<div>
					<h1 className="h2 fw-bold mb-1 d-flex flex-wrap align-items-center gap-2">
						<FaHeart className="text-danger flex-shrink-0" />
						<span>My Wishlist</span>
						<span className="badge bg-dark fs-6 rounded-5">
							{wishlist.length} Saved
						</span>
					</h1>
					<p className="text-muted mb-0">
						Compare your shortlisted rides, check city on-road prices, or calculate monthly EMI.
					</p>
				</div>

				<div className="d-flex flex-wrap gap-2">
					{wishlist.length >= 2 && (
						<Link
							to={`/compare/${encodeURIComponent(
								wishlist[0].model
							)}/${encodeURIComponent(wishlist[1].model)}`}
							className="btn btn-danger rounded-5 fw-semibold"
						>
							<FaExchangeAlt className="me-1" /> Compare First 2
						</Link>
					)}
					<button
						type="button"
						className="btn btn-outline-dark rounded-5"
						onClick={handleClearAll}
					>
						Clear All
					</button>
				</div>
			</div>

			<div className="row g-4">
				{wishlist.map((item) => (
					<div className="col-12 col-md-6 col-lg-4" key={item.model}>
						<BikeCard bike={item} onRemove={handleRemove} />
					</div>
				))}
			</div>
		</div>
	);
};

export default WishList;
