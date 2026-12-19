import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import "./BikeSearchAutocomplete.css";

const BikeBookSelect = ({
	options = [],
	value = "",
	onChange,
	placeholder = "Select option",
	ariaLabel,
	disabled = false,
	searchable = true,
	headerLabel,
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const [filterText, setFilterText] = useState("");
	const [activeIndex, setActiveIndex] = useState(-1);
	const wrapperRef = useRef(null);
	const filterRef = useRef(null);

	const normalizedOptions = useMemo(
		() =>
			options.map((opt) =>
				typeof opt === "string" ? { value: opt, label: opt } : opt
			),
		[options]
	);

	const filteredOptions = useMemo(() => {
		const q = filterText.trim().toLowerCase();
		if (!q) return normalizedOptions;
		return normalizedOptions.filter((opt) =>
			opt.label.toLowerCase().includes(q)
		);
	}, [normalizedOptions, filterText]);

	const selectedOption = normalizedOptions.find((opt) => opt.value === value);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
				setIsOpen(false);
				setFilterText("");
				setActiveIndex(-1);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	useEffect(() => {
		if (isOpen && searchable && normalizedOptions.length > 6 && filterRef.current) {
			filterRef.current.focus();
		}
	}, [isOpen, searchable, normalizedOptions.length]);

	const handleSelect = (optValue) => {
		onChange(optValue);
		setIsOpen(false);
		setFilterText("");
		setActiveIndex(-1);
	};

	const handleKeyDown = (e) => {
		if (disabled) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			if (!isOpen) {
				setIsOpen(true);
				setActiveIndex(0);
				return;
			}
			setActiveIndex((prev) =>
				filteredOptions.length === 0 ? -1 : (prev + 1) % filteredOptions.length
			);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (!isOpen || filteredOptions.length === 0) return;
			setActiveIndex((prev) =>
				prev <= 0 ? filteredOptions.length - 1 : prev - 1
			);
		} else if (e.key === "Escape") {
			setIsOpen(false);
			setFilterText("");
			setActiveIndex(-1);
		} else if (e.key === "Enter" && isOpen && activeIndex >= 0 && filteredOptions[activeIndex]) {
			e.preventDefault();
			handleSelect(filteredOptions[activeIndex].value);
		}
	};

	return (
		<div className="bb-select-wrapper" ref={wrapperRef}>
			<button
				type="button"
				className={`bb-select-trigger ${isOpen ? "is-open" : ""}`}
				aria-label={ariaLabel || placeholder}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
				disabled={disabled}
				onClick={() => {
					if (disabled) return;
					setIsOpen((prev) => !prev);
					setFilterText("");
					setActiveIndex(-1);
				}}
				onKeyDown={handleKeyDown}
			>
				<span
					className={`bb-select-label ${
						selectedOption ? "" : "bb-select-placeholder"
					}`}
				>
					{selectedOption ? selectedOption.label : placeholder}
				</span>
				<FaChevronDown className="bb-select-caret" aria-hidden="true" />
			</button>

			{isOpen && (
				<div className="bb-popup" role="listbox">
					{headerLabel && (
						<div className="bb-popup-header">
							<span>{headerLabel}</span>
							<span>{filteredOptions.length}</span>
						</div>
					)}

					{searchable && normalizedOptions.length > 6 && (
						<div className="bb-select-filter-wrap">
							<input
								ref={filterRef}
								type="text"
								className="bb-select-filter"
								placeholder={`Filter ${placeholder.toLowerCase()}...`}
								value={filterText}
								onChange={(e) => {
									setFilterText(e.target.value);
									setActiveIndex(0);
								}}
								onKeyDown={handleKeyDown}
							/>
						</div>
					)}

					{filteredOptions.length > 0 ? (
						<ul className="bb-popup-list">
							{filteredOptions.map((opt, idx) => (
								<li
									key={opt.value}
									role="option"
									aria-selected={opt.value === value}
									className={`bb-select-option ${
										opt.value === value ? "is-selected" : ""
									} ${idx === activeIndex ? "is-active" : ""}`}
									onMouseEnter={() => setActiveIndex(idx)}
									onMouseDown={(e) => {
										e.preventDefault();
										handleSelect(opt.value);
									}}
								>
									<span>{opt.label}</span>
									{opt.meta && (
										<span className="bb-select-option-meta">{opt.meta}</span>
									)}
								</li>
							))}
						</ul>
					) : (
						<div className="bb-popup-empty py-3">No matches found</div>
					)}
				</div>
			)}
		</div>
	);
};

export default BikeBookSelect;
