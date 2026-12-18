import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const LoginForm = ({ newUser }) => {
	const [user, setUser] = useState({
		username: "",
		password: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		toast.success("Welcome back! Login successful.", {
			theme: "dark",
			onClose: () => {
				navigate(`/`);
			},
			autoClose: 2000,
		});
	};

	return (
		<div>
			<h3 className="fw-bold mb-1">Welcome Back</h3>
			<p className="text-muted small mb-4">
				Sign in to access your BikeBook wishlist and comparisons.
			</p>

			<form onSubmit={handleSubmit}>
				<div className="mb-3">
					<label className="form-label fw-semibold" htmlFor="login-username">
						Username or Email
					</label>
					<div className="input-group">
						<span className="input-group-text bg-light">
							<FaUser className="text-muted" />
						</span>
						<input
							className="form-control"
							id="login-username"
							type="text"
							placeholder="Enter your username or email"
							value={user.username}
							onChange={(e) => setUser({ ...user, username: e.target.value })}
							required
						/>
					</div>
				</div>

				<div className="mb-3">
					<label className="form-label fw-semibold" htmlFor="login-password">
						Password
					</label>
					<div className="input-group">
						<span className="input-group-text bg-light">
							<FaLock className="text-muted" />
						</span>
						<input
							className="form-control"
							id="login-password"
							type={showPassword ? "text" : "password"}
							placeholder="Enter your password"
							value={user.password}
							onChange={(e) => setUser({ ...user, password: e.target.value })}
							required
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
				</div>

				<div className="d-grid mt-4">
					<button
						className="btn btn-danger btn-lg rounded-5 fw-bold"
						type="submit"
					>
						Log In
					</button>
				</div>
			</form>

			<p className="text-center text-muted small mt-4 mb-0">
				New to BikeBook?{" "}
				<button
					type="button"
					className="btn btn-link p-0 fw-bold text-danger text-decoration-none"
					onClick={newUser}
				>
					Create an account
				</button>
			</p>
		</div>
	);
};

export default LoginForm;
