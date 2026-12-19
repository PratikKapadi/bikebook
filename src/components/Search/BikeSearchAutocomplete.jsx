import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight, FaFire, FaSearch, FaTimes } from "react-icons/fa";
import { isElectricBike } from "../../models/bikes";
import "./BikeSearchAutocomplete.css";

const POPULAR_MODELS = [
	"Hunter 350",
	"Classic 350",
	"R15 V4",
	"Activa 6G",
	"S1 Pro",
	"Duke 390",
];

const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const HighlightedText = ({ text, query }) => {
	const trimmed = query.trim();
	if (!trimmed) return text;
	const parts = String(text).split(new RegExp(`(${escapeRegExp(trimmed)})`, "ig"));
	return (
		<>
			{parts.map((part, i) =>
				part.toLowerCase() === trimmed.toLowerCase() ? (
					<mark key={i} className="bb-match-highlight">
						{part}
					</mark>
				) : (
					<React.Fragment key={i}>{part}</React.Fragment>
				)
			)}
		</>
	);
};

const BikeSearchAutocomplete = ({
	bikes = [],
	value,
	onChange,
	onSelect,
	placeholder = "Search Bikes, Scooters & EVs",
	ariaLabel = "Search bikes",
	size = "md",
	widePopup = false,
	maxResults = 8,
	footerHint = "Click a ride to view details",
	popupAlign = "left",
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(-1);
	const wrapperRef = useRef(null);
	const listRef = useRef(null);
	const listboxId = useId();

	const trimmedQuery = value.trim().toLowerCase();

	const suggestions = useMemo(() => {
		if (!trimmedQuery) {
			const popular = POPULAR_MODELS.map((m) =>
				bikes.find((b) => b.model === m)
			).filter(Boolean);
			return popular.length > 0 ? popular : bikes.slice(0, 6);
		}

		return bikes
			.filter((bike) => {
				const haystack = `${bike.brand} ${bike.model} ${bike.type} ${
					bike.specifications?.Engine || ""
				} ${bike.specifications?.Fuel_Type || ""}`.toLowerCase();
				return haystack.includes(trimmedQuery);
			})
			.sort((a, b) => {
				const aModel = a.model.toLowerCase();
				const bModel = b.model.toLowerCase();
				const aStarts = aModel.startsWith(trimmedQuery) ? 0 : 1;
				const bStarts = bModel.startsWith(trimmedQuery) ? 0 : 1;
				return aStarts - bStarts;
			})
			.slice(0, maxResults);
	}, [bikes, trimmedQuery, maxResults]);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
				setIsOpen(false);
				setActiveIndex(-1);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	useEffect(() => {
		if (activeIndex >= 0 && listRef.current) {
			const item = listRef.current.children[activeIndex];
			if (item && typeof item.scrollIntoView === "function") {
				item.scrollIntoView({ block: "nearest" });
			}
		}
	}, [activeIndex]);

	const handleSelectBike = (bike) => {
		setIsOpen(false);
		setActiveIndex(-1);
		onSelect(bike);
	};

	const handleKeyDown = (e) => {
		if (e.key === "ArrowDown") {
			e.preventDefault();
			if (!isOpen) {
				setIsOpen(true);
				setActiveIndex(0);
				return;
			}
			setActiveIndex((prev) =>
				suggestions.length === 0 ? -1 : (prev + 1) % suggestions.length
			);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (!isOpen || suggestions.length === 0) return;
			setActiveIndex((prev) =>
				prev <= 0 ? suggestions.length - 1 : prev - 1
			);
		} else if (e.key === "Escape") {
			setIsOpen(false);
			setActiveIndex(-1);
		} else if (e.key === "Enter" && isOpen && activeIndex >= 0 && suggestions[activeIndex]) {
			e.preventDefault();
			handleSelectBike(suggestions[activeIndex]);
		}
	};

	const popupStyle =
		popupAlign === "center"
			? { left: "50%", right: "auto", transform: "translateX(-50%)", width: "100%" }
			: undefined;

	return (
		<div className="bb-search-wrapper" ref={wrapperRef}>
			<div className="bb-search-input-wrap">
				<FaSearch className="bb-search-leading-icon" aria-hidden="true" />
				<input
					type="search"
					className={`bb-search-input ${
						size === "lg" ? "bb-search-input--lg" : ""
					}`}
					placeholder={placeholder}
					aria-label={ariaLabel}
					aria-controls={listboxId}
					aria-expanded={isOpen}
					aria-autocomplete="list"
					role="combobox"
					autoComplete="off"
					value={value}
					onFocus={() => setIsOpen(true)}
					onChange={(e) => {
						onChange(e.target.value);
						setIsOpen(true);
						setActiveIndex(-1);
					}}
					onKeyDown={handleKeyDown}
				/>
				{value && (
					<button
						type="button"
						className="bb-search-clear-btn"
						aria-label="Clear search"
						onClick={() => {
							onChange("");
							setActiveIndex(-1);
							setIsOpen(true);
						}}
					>
						<FaTimes />
					</button>
				)}
			</div>

			{isOpen && (
				<div
					id={listboxId}
					className={`bb-popup ${widePopup ? "bb-popup--wide" : ""}`}
					style={popupStyle}
					role="listbox"
				>
					<div className="bb-popup-header">
						<span className="d-flex align-items-center gap-1">
							{!trimmedQuery && <FaFire className="text-danger" />}
							{trimmedQuery
								? `${suggestions.length} matching ride${
										suggestions.length === 1 ? "" : "s"
								  }`
								: "Popular Rides"}
						</span>
						<span>{bikes.length}+ models</span>
					</div>

					{suggestions.length > 0 ? (
						<ul className="bb-popup-list" ref={listRef}>
							{suggestions.map((bike, idx) => {
								const electric = isElectricBike(bike);
								return (
									<li
										key={bike.model}
										role="option"
										aria-selected={idx === activeIndex}
										className={`bb-search-item ${
											idx === activeIndex ? "is-active" : ""
										}`}
										onMouseEnter={() => setActiveIndex(idx)}
										onMouseDown={(e) => {
											e.preventDefault();
											handleSelectBike(bike);
										}}
									>
										<div className="bb-search-thumb">
											<img
												src={bike.imageURL}
												alt={`${bike.brand} ${bike.model}`}
												loading="lazy"
											/>
										</div>
										<div className="bb-search-meta">
											<div className="bb-search-title">
												<HighlightedText
													text={`${bike.brand} ${bike.model}`}
													query={value}
												/>
											</div>
											<div className="bb-search-sub">
												<span
													className={
														electric
															? "bb-search-ev-badge"
															: "bb-search-type-badge"
													}
												>
													{bike.type}
												</span>
												{bike.specifications?.Engine && (
													<span>{bike.specifications.Engine}</span>
												)}
											</div>
										</div>
										<div className="text-end d-flex align-items-center gap-2">
											<span className="bb-search-price">{bike.price}</span>
											<FaChevronRight className="bb-search-arrow" />
										</div>
									</li>
								);
							})}
						</ul>
					) : (
						<div className="bb-popup-empty">
							<div className="mb-2">
								No rides found for <strong>&ldquo;{value.trim()}&rdquo;</strong>
							</div>
							<Link
								to="/brand"
								className="btn btn-sm btn-danger rounded-5 px-3"
								onClick={() => setIsOpen(false)}
							>
								Browse All Brands
							</Link>
						</div>
					)}

					<div className="bb-popup-footer">
						<span>Use ↑ ↓ &amp; Enter</span>
						<span>{footerHint}</span>
					</div>
				</div>
			)}
		</div>
	);
};

export default BikeSearchAutocomplete;
