import React, { useState } from "react";
import { FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const SignUpForm = ({ existingUser }) => {
	const [user, setUser] = useState({
		username: "",
		EmailAddress: "",
		password: "",
		confirmPassword: "",
	});
	const [showPassword, setShowPassword] = useState(false);

	const passwordsMismatch =
		user.confirmPassword.length > 0 && user.password !== user.confirmPassword;

	const submitForm = (e) => {
		e.preventDefault();
		if (user.password !== user.confirmPassword) {
			toast.error("Confirm password does not match.", { theme: "dark" });
			return;
		}
		toast.success("Congrats! You have successfully registered.", {
			theme: "dark",
			onClose: () => {
				existingUser();
			},
			autoClose: 2000,
		});
	};

	return (
		<div>
			<h3 className="fw-bold mb-1">Create Account</h3>
			<p className="text-muted small mb-4">
				Join BikeBook to shortlist bikes and calculate custom EMIs.
			</p>

			<form onSubmit={submitForm}>
				<div className="mb-3">
					<label className="form-label fw-semibold" htmlFor="signup-name">
						Full Name
					</label>
					<div className="input-group">
						<span className="input-group-text bg-light">
							<FaUser className="text-muted" />
						</span>
						<input
							id="signup-name"
							type="text"
							className="form-control"
							placeholder="Enter your full name"
							value={user.username}
							onChange={(e) => setUser({ ...user, username: e.target.value })}
							required
						/>
					</div>
				</div>

				<div className="mb-3">
					<label className="form-label fw-semibold" htmlFor="signup-email">
						Email Address
					</label>
					<div className="input-group">
						<span className="input-group-text bg-light">
							<FaEnvelope className="text-muted" />
						</span>
						<input
							id="signup-email"
							type="email"
							className="form-control"
							placeholder="you@example.com"
							value={user.EmailAddress}
							onChange={(e) =>
								setUser({ ...user, EmailAddress: e.target.value })
							}
							required
						/>
					</div>
				</div>

				<div className="mb-3">
					<label className="form-label fw-semibold" htmlFor="signup-password">
						New Password
					</label>
					<div className="input-group">
						<span className="input-group-text bg-light">
							<FaLock className="text-muted" />
						</span>
						<input
							id="signup-password"
							type={showPassword ? "text" : "password"}
							className="form-control"
							placeholder="Create strong password"
							value={user.password}
							onChange={(e) => setUser({ ...user, password: e.target.value })}
							required
							pattern="(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&]).{8,20}"
						/>
						<button
							type="button"
							className="btn btn-outline-secondary"
							onClick={() => setShowPassword((prev) => !prev)}
							aria-label={showPassword ? "Hide password" : "Show password"}
						>
							{showPassword ? <FaEyeSlash /> : <FaEye />}
						</button>
					</div>
					<div className="form-text">
						8–20 chars with uppercase, lowercase, digit, and symbol (!@#$%^&amp;).
					</div>
				</div>

				<div className="mb-3">
					<label className="form-label fw-semibold" htmlFor="signup-confirm">
						Confirm Password
					</label>
					<div className="input-group">
						<span className="input-group-text bg-light">
							<FaLock className="text-muted" />
						</span>
						<input
							id="signup-confirm"
							type={showPassword ? "text" : "password"}
							className={`form-control ${passwordsMismatch ? "is-invalid" : ""}`}
							placeholder="Re-enter your password"
							value={user.confirmPassword}
							onChange={(e) =>
								setUser({ ...user, confirmPassword: e.target.value })
							}
							required
						/>
					</div>
					{passwordsMismatch && (
						<div className="text-danger small mt-1">
							Confirm password does not match.
						</div>
					)}
				</div>

				<div className="d-grid mt-4">
					<button
						className="btn btn-danger btn-lg rounded-5 fw-bold"
						type="submit"
					>
						Sign Up
					</button>
				</div>
			</form>

			<p className="text-center text-muted small mt-4 mb-0">
				Already have an account?{" "}
				<button
					type="button"
					className="btn btn-link p-0 fw-bold text-danger text-decoration-none"
					onClick={existingUser}
				>
					Log in
				</button>
			</p>
		</div>
	);
};

export default SignUpForm;
