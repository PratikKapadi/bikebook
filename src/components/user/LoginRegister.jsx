import React, { useState } from "react";
import { FaCalculator, FaExchangeAlt, FaHeart, FaMotorcycle } from "react-icons/fa";
import SeoMeta from "../SeoMeta";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";

const LoginRegister = () => {
	const [isNewUser, setIsNewUser] = useState(false);

	return (
		<div className="container my-3 my-md-5">
			<SeoMeta
				title="Login or Register | BikeBook"
				description="Sign in or create a BikeBook account to shortlist bikes, compare models, and plan two-wheeler EMIs."
				canonicalPath="/login-register"
			/>
			<div className="row justify-content-center">
				<div className="col-12 col-lg-10 col-xl-9">
					<div className="card border-0 shadow-lg rounded-4 overflow-hidden">
						<div className="row g-0">
							{/* Left Brand Showcase Panel */}
							<div
								className="col-12 col-md-5 d-flex flex-column justify-content-between p-4 p-md-5 text-white"
								style={{
									background: "linear-gradient(145deg, #212529 0%, #4a4946 100%)",
								}}
							>
								<div>
									<span className="badge bg-danger rounded-5 px-3 py-2 mb-3">
										BikeBook Account
									</span>
									<h1 className="h2 fw-bold text-white mb-2">
										Ride Smarter with BikeBook
									</h1>
									<p className="text-light opacity-75 small mb-4">
										Save your favorite bikes, compare specs side by side, check real state RTO pricing, and plan your monthly EMI.
									</p>
								</div>

								<div className="d-flex flex-column gap-3 small">
									<div className="d-flex align-items-center gap-2">
										<FaMotorcycle className="text-danger fs-5 flex-shrink-0" />
										<span>55+ Bikes, Scooters &amp; Electric Two-Wheelers</span>
									</div>
									<div className="d-flex align-items-center gap-2">
										<FaExchangeAlt className="text-warning fs-5 flex-shrink-0" />
										<span>Any-to-Any Specification &amp; Feature Comparison</span>
									</div>
									<div className="d-flex align-items-center gap-2">
										<FaCalculator className="text-danger fs-5 flex-shrink-0" />
										<span>Actual State RTO Rates &amp; Live EMI Planner</span>
									</div>
									<div className="d-flex align-items-center gap-2">
										<FaHeart className="text-danger fs-5 flex-shrink-0" />
										<span>Personal Wishlist for Quick Shortlisting</span>
									</div>
								</div>
							</div>

							{/* Right Auth Form Panel */}
							<div className="col-12 col-md-7 bg-white p-4 p-md-5">
								<div
									className="btn-group w-100 mb-4 p-1 rounded-5"
									style={{ backgroundColor: "#DCDADA" }}
									role="group"
									aria-label="Authentication mode"
								>
									<button
										type="button"
										className={`btn rounded-5 fw-semibold ${
											!isNewUser ? "btn-danger shadow-sm" : "btn-transparent text-dark"
										}`}
										onClick={() => setIsNewUser(false)}
									>
										Log In
									</button>
									<button
										type="button"
										className={`btn rounded-5 fw-semibold ${
											isNewUser ? "btn-danger shadow-sm" : "btn-transparent text-dark"
										}`}
										onClick={() => setIsNewUser(true)}
									>
										Sign Up
									</button>
								</div>

								{isNewUser ? (
									<SignUpForm existingUser={() => setIsNewUser(false)} />
								) : (
									<LoginForm newUser={() => setIsNewUser(true)} />
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoginRegister;
