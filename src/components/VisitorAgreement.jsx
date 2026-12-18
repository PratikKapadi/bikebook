import React from "react";
import { Link } from "react-router-dom";
import { FaFileContract } from "react-icons/fa";
import SeoMeta from "./SeoMeta";

const AGREEMENT_SECTIONS = [
	{
		title: "1. Acceptance of Terms",
		body: "By accessing or browsing BikeBook, you agree to comply with and be bound by this Visitor Agreement. If you do not agree with any part of these terms, please discontinue using the platform.",
	},
	{
		title: "2. Informational Vehicle & Pricing Data",
		body: "All ex-showroom prices, specifications, features, city/state RTO road tax rates, insurance slabs, and EMI calculations displayed on BikeBook are provided for general informational and comparison purposes only. Final on-road prices and financing terms may vary by dealership, variant, and prevailing government notifications.",
	},
	{
		title: "3. User Conduct & Reviews",
		body: "Visitors agree to use BikeBook responsibly for personal vehicle research and comparison. Automated scraping, unauthorized reproduction of catalog data, or posting misleading/offensive review content is prohibited.",
	},
	{
		title: "4. Intellectual Property",
		body: "All BikeBook branding, layout designs, and original content are the property of BikeBook. Manufacturer names, logos, and vehicle model names belong to their respective owners and are used strictly for identification and informational reference.",
	},
	{
		title: "5. Third-Party Links",
		body: "BikeBook may contain links to external social media platforms or partner websites. We do not control and are not responsible for the content, availability, or privacy practices of third-party sites.",
	},
	{
		title: "6. Limitation of Liability",
		body: "BikeBook provides all tools and information on an 'as-is' basis without warranties of any kind. BikeBook shall not be liable for any direct or indirect loss arising from reliance on estimated pricing, specifications, or EMI figures shown on this site.",
	},
	{
		title: "7. Updates to This Agreement",
		body: "We may revise this Visitor Agreement periodically without prior notice. Continued use of BikeBook after updates constitutes acceptance of the revised terms.",
	},
	{
		title: "8. Contact Information",
		body: "For questions regarding this Visitor Agreement, please reach out to legal@bikebook.com.",
	},
];

const VisitorAgreement = () => {
	return (
		<div className="container my-5">
			<SeoMeta
				title="Visitor Agreement | BikeBook"
				description="Review the BikeBook Visitor Agreement covering pricing disclaimers, user conduct, intellectual property, and terms of use."
				canonicalPath="/visitor-agreement"
			/>
			<div className="row justify-content-center">
				<div className="col-12 col-lg-9">
					<div className="card border-0 shadow-sm rounded-4 overflow-hidden">
						<div
							className="p-4 p-md-5 text-white"
							style={{
								background: "linear-gradient(145deg, #212529 0%, #4a4946 100%)",
							}}
						>
							<span className="badge bg-danger rounded-5 px-3 py-2 mb-3">
								Legal &amp; Terms
							</span>
							<h1 className="fw-bold text-white mb-2 d-flex align-items-center gap-2">
								<FaFileContract className="text-warning" />
								<span>Visitor Agreement</span>
							</h1>
							<p className="text-light mb-0" style={{ opacity: 0.9 }}>
								Welcome to BikeBook. Please review the terms governing your visit and use of our vehicle discovery, comparison, on-road pricing, and EMI tools.
							</p>
						</div>

						<div className="card-body p-4 p-md-5 bg-white">
							{AGREEMENT_SECTIONS.map(({ title, body }) => (
								<div className="mb-4" key={title}>
									<h5 className="fw-bold text-dark mb-2">{title}</h5>
									<p className="text-muted mb-0">{body}</p>
								</div>
							))}

							<hr className="my-4" />

							<div className="d-flex flex-wrap gap-2">
								<Link to="/" className="btn btn-danger rounded-5 px-4">
									Back to Home
								</Link>
								<Link
									to="/privacy"
									className="btn btn-outline-dark rounded-5 px-4"
								>
									View Privacy Policy
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default VisitorAgreement;
