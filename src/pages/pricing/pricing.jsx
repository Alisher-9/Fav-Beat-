import "./pricing.css";
import { useScrollReveal } from "../animation/animation";
import { useState } from "react";

const about = [
	{
		feature: "Number of artists",
		free: "Up to 3",
		preium: "Unlimited",
	},
	{
		feature: "Audio quality",
		free: "Standard (128kbps)",
		preium: "Hi-Fi (320kbps)",
	},
	{
		feature: "Ads",
		free: "Yes",
		preium: "No ads",
	},
	{
		feature: "Skip songs",
		free: "6 per hour",
		preium: "Unlimited",
	},
	{
		feature: "Offline downloads",
		free: <i class="bxr  bx-x"></i>,
		preium: <i class="bxr  bx-check"></i>,
	},
	{
		feature: "Voice control",
		free: <i class="bxr  bx-x"></i>,
		preium: <i class="bxr  bx-check"></i>,
	},
	{
		feature: "Exclusive artist content",
		free: <i class="bxr  bx-x"></i>,
		preium: <i class="bxr  bx-check"></i>,
	},
	{
		feature: "Early access to releases",
		free: <i class="bxr  bx-x"></i>,
		preium: <i class="bxr  bx-check"></i>,
	},
	{
		feature: "Mobile & web access",
		free: <i class="bxr  bx-check"></i>,
		preium: <i class="bxr  bx-check"></i>,
	},
	{
		feature: "Personalized playlists",
		free: <i class="bxr  bx-check"></i>,
		preium: <i class="bxr  bx-check"></i>,
	},
];

const quiz = [
	{
		title: "Can I switch from Free to Premium anytime?",
		text: "Yes! You can upgrade to Premium at any time and start enjoying all premium features immediately.",
	},
	{
		title: "What happens when I cancel Premium?",
		text: "You'll continue to have Premium access until the end of your billing period, then you'll automatically switch to the Free plan.",
	},
	{
		title:"Can I download music for offline listening?",
		text: "Offline downloads are available exclusively for Premium subscribers. You can download unlimited songs to listen without internet.",
	},
];

const PricingPage = () => {
	const [isAnnual, setIsAnnual] = useState(false);

	useScrollReveal();
	return (
		<>
			<section className="pricing">
				<div className="container">
					<h5 className="voise_descrpiton">
						<i class="bxr  bx-sparkles-alt"></i> AI-Powered Voice Control
					</h5>
					<h1 className="pricing_title all_title">
						Choose Your <span>Perfect Plan</span>
					</h1>
					<p className="all_text pricing_text">
						Start free and upgrade anytime. Cancel whenever you want. No
						commitments.
					</p>

					<div className="pricing_btn_card">
						<button
							className={`pricing_btn p_btn1 ${!isAnnual ? "active" : ""}`}
							onClick={() => setIsAnnual(false)}
						>
							Monthly
						</button>
						<button
							className={`pricing_btn p_btn2 ${isAnnual ? "active" : ""}`}
							onClick={() => setIsAnnual(true)}
						>
							Annual <span>Save 20%</span>
						</button>
					</div>

					<div className="sub-grid">
						<div className="sub-card">
							<div className="sub-card-header">
								<h3 className="title">Free</h3>
								<p className="subtitle">Perfect for casual listeners</p>
								<div className="price-box">
									<span className="price">$0</span>
									<span className="period">/forever</span>
								</div>
							</div>
							<ul className="sub-features">
								<li className="check_card" style={{ transitionDelay: "200ms" }}>
									<div className="check">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Choose up to 3 artists
								</li>
								<li className="check_card" style={{ transitionDelay: "300ms" }}>
									<div className="check">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Standard audio quality
								</li>
								<li className="check_card" style={{ transitionDelay: "400ms" }}>
									<div className="check">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Ads between songs
								</li>
								<li className="check_card" style={{ transitionDelay: "500ms" }}>
									<div className="check">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Skip 6 songs per hour
								</li>
								<li className="check_card" style={{ transitionDelay: "600ms" }}>
									<div className="check">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Mobile & web access
								</li>
							</ul>
							<button className="sub-btn dark btn1 nav_btn">
								Get Started Free
							</button>
						</div>

						<div className="sub-card highlighted">
							<div className="popular-badge">
								<span>Most Popular</span>
							</div>
							<div className="sub-card-header">
								<h3 className="title">Premium</h3>
								<p className="subtitle">For the true music lover</p>
								<div className="price-box">
									<span className="price">$9.99</span>
									<span className="period">/per month</span>
								</div>
							</div>
							<ul className="sub-features">
								<li className="check_card" style={{ transitionDelay: "200ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Unlimited artists
								</li>
								<li className="check_card" style={{ transitionDelay: "300ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									High-fidelity audio quality
								</li>
								<li className="check_card" style={{ transitionDelay: "400ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Ad-free listening
								</li>
								<li className="check_card" style={{ transitionDelay: "500ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Unlimited skips
								</li>
								<li className="check_card" style={{ transitionDelay: "600ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Offline downloads
								</li>
								<li className="check_card" style={{ transitionDelay: "700ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Voice control
								</li>
								<li className="check_card" style={{ transitionDelay: "800ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>{" "}
									</div>
									Exclusive artist content
								</li>
								<li className="check_card" style={{ transitionDelay: "900ms" }}>
									<div className="check check-grad">
										<i class="bxr  bx-check"></i>
									</div>
									Early access to new releases
								</li>
							</ul>
							<button className="sub-btn grad btn2 nav_btn">
								Start Free Trial
							</button>
						</div>
					</div>

					<h2 className="page_title">Compare Plans</h2>

					<div className="pricing_about-content">
						<div className="pricing_about-card pricing_header">
							<div className="pricing_feature_card">
								<h3 className="pricing_card-title">Feature</h3>
							</div>

							<div className="pricing_free_card">
								<h3 className="pricing_card-title">Free</h3>
							</div>

							<div className="pricing_preium_card">
								<h3 className="pricing_card-title">Premium</h3>
							</div>
						</div>

						<div className="pricing_title-cards">
							{about.map((about, index) => (
								<div className="pricing_about-card" key={index}>
									<div className="pricing_feature_card">
										<h4 className="about_card-feature pricing_card-text">
											{about.feature}
										</h4>
									</div>
									<div className="pricing_free_card">
										<h4 className="about_card-free pricing_card-text">
											{about.free}
										</h4>
									</div>
									<div className="pricing_preium_card">
										<h4 className="about_card-premium pricing_card-text">
											{about.preium}
										</h4>
									</div>
								</div>
							))}
						</div>
					</div>

					<h2 className="page_title">Frequently Asked Questions</h2>

					<div className="pricing_quiz">
						{quiz.map((quiz, index) => (
							<div className="quiz_card" key={index} style={{transitionDelay:`${index * 200}ms`}}>
								<h3 className="quiz_title">{quiz.title}</h3>
								<p className="quiz_text">{quiz.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default PricingPage;
