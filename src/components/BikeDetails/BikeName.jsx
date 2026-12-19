import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { WishlistContext } from "../../App";
import { toast } from "react-toastify";
import { wishlistBike } from "../../models/bikes";
import { TiHeartOutline, TiHeartFullOutline } from "react-icons/ti";

const BikeName = ({ bike }) => {
  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const isInWishlist = Boolean(wishlistBike(wishlist, bike.model));
  const navigate = useNavigate();
  const [isExpand, setIsExpand] = useState(false);

  const handlePrice = () => {
    navigate(`/OnRoadPrice/${bike.model}`);
  };

  const toggleDescription = () => {
    setIsExpand((prev) => !prev);
  };

  const likeBtn = () => {
    if (!isInWishlist) {
      addToWishlist(bike);
      toast.success("Added to Wishlist", { theme: "dark" });
    } else {
      removeFromWishlist(bike);
      toast.success("Removed from Wishlist", { theme: "dark" });
    }
  };

  return (
    <div className="d-flex flex-column flex-md-row p-2 p-lg-3 gap-3 gap-md-4 w-100 align-items-center mt-2">
      <div className="text-center w-100 position-relative bg-white rounded-4 border p-3 shadow-sm">
        <img
          src={bike.imageURL}
          alt={bike.model}
          className="rounded-3 img-fluid w-100"
          style={{ maxHeight: "360px", objectFit: "contain" }}
        />
        <button
          type="button"
          className="btn btn-light rounded-circle shadow-sm position-absolute d-flex align-items-center justify-content-center p-1"
          style={{ top: "10px", right: "10px", width: "42px", height: "42px" }}
          onClick={likeBtn}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isInWishlist ? (
            <TiHeartFullOutline size={28} style={{ color: "red" }} />
          ) : (
            <TiHeartOutline size={28} style={{ color: "#6c757d" }} />
          )}
        </button>
      </div>
      <div className="d-flex flex-column h-100 gap-1 my-auto w-100">
        <h1 className="h2 fw-bold">
          {bike.brand} {bike.model}
        </h1>
        <p className="text-muted text-justify ">
          {isExpand
            ? bike.description
            : `${bike.description.substring(0, 200)}...`}{" "}
          <span
            className="link-primary link-opacity-50"
            style={{ cursor: "pointer" }}
            onClick={toggleDescription}
          >
            {!isExpand ? "Show More" : "Show Less"}
          </span>{" "}
        </p>

        <h2>{bike.price}.00</h2>
        <p>*Ex-showroom price</p>
        <div className="d-flex flex-wrap gap-2">
          <button
            className="btn btn-danger rounded-5 px-4 flex-grow-1 flex-sm-grow-0"
            onClick={handlePrice}
          >
            Get on Road Price
          </button>
          <button
            className="btn btn-outline-dark rounded-5 px-3 flex-grow-1 flex-sm-grow-0"
            onClick={() => navigate(`/emi-calculator/${bike.model}`)}
          >
            Calculate EMI
          </button>
          <button
            className="btn btn-outline-secondary rounded-5 px-3 flex-grow-1 flex-sm-grow-0"
            onClick={() =>
              navigate(
                `/compare/${encodeURIComponent(bike.model)}/${encodeURIComponent(
                  bike.model === "Hunter 350" ? "Classic 350" : "Hunter 350"
                )}`
              )
            }
          >
            Compare
          </button>
        </div>
      </div>
    </div>
  );
};

export default BikeName;
