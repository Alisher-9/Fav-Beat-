import "./footer.css";


const Footer = () => {
	return (
		<footer className="footer">
			<div className="footer-container">
				<div className="footer-grid">
					<div>
						<a href="/" className="brand title">
							<div className="brand-icon">♫</div>
							<span className="brand-title">SoloTune</span>
						</a>
						
						<div className="subtitle">

						<p className="brand-text">Your music. Your way. Nothing else.</p>

						<div className="socials">
							<a href="#" className="social-circle"><i class='bx bxl-twitter' ></i></a>
							<a href="#" className="social-circle"><i class='bx bxl-instagram'></i></a>
							<a href="#" className="social-circle"><i class='bx bxl-facebook' ></i></a>
							<a href="#" className="social-circle"><i class='bx bxl-youtube' ></i></a>
						</div>
						</div>
					</div>

					<div>
						<h3 className="footer-title title">Product</h3>
						<ul className="footer-list subtitle">
							<li>
								<a href="/" className="footer-link">
									Features
								</a>
							</li>
							<li>
								<a href="/pricing" className="footer-link">
									Pricing
								</a>
							</li>
							<li>
								<a href="/voice-control" className="footer-link">
									Voice Control
								</a>
							</li>
							<li>
								<a href="#" className="footer-link">
									Mobile App
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="footer-title title">Company</h3>
						<ul className="footer-list subtitle">
							<li>
								<a href="/about" className="footer-link">
									About Us
								</a>
							</li>
							<li>
								<a href="#" className="footer-link">
									Careers
								</a>
							</li>
							<li>
								<a href="#" className="footer-link">
									Press
								</a>
							</li>
							<li>
								<a href="/contact" className="footer-link">
									Contact
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="footer-title title">Legal</h3>
						<ul className="footer-list subtitle">
							<li>
								<a href="#" className="footer-link">
									Privacy Policy
								</a>
							</li>
							<li>
								<a href="#" className="footer-link">
									Terms of Service
								</a>
							</li>
							<li>
								<a href="#" className="footer-link">
									Cookie Policy
								</a>
							</li>
							<li>
								<a href="#" className="footer-link">
									Licenses
								</a>
							</li>
						</ul>
					</div>
				</div>

				<div className="footer-bottom header_description">
					© 2025 SoloTune. All rights reserved.
				</div>
			</div>
		</footer>
	);
}


export default Footer