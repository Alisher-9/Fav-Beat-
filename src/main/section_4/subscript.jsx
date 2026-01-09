import "./subscript.css";

// const plans = [
//   {
//     name: "Free",
//     price: "$0",
//     period: "forever",
//     description: "Perfect for casual listeners",
//     features: [
//       "Choose up to 3 artists",
//       "Standard audio quality",
//       "Ads between songs",
//       "Skip 6 songs per hour",
//       "Mobile & web access",
//     ],
//     cta: "Get Started Free",
//     highlighted: false,
//   },
//   {
//     name: "Premium",
//     price: "$9.99",
//     period: "per month",
//     description: "For the true music lover",
//     features: [
//       "Unlimited artists",
//       "High-fidelity audio quality",
//       "Ad-free listening",
//       "Unlimited skips",
//       "Offline downloads",
//       "Voice control",
//       "Exclusive artist content",
//       "Early access to new releases",
//     ],
//     cta: "Start Free Trial",
//     highlighted: true,
//   },
// ];

const Subscription = () => {
	return (
		<section className="sub-wrapper">
			<div className="sub-container">
				<div className="sub-header ">
					<h2 className="work_title">Choose Your Plan</h2>
					<p className="work_descrption">Start free and upgrade anytime. Cancel whenever you want.</p>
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
							<li className="check_card" style={{transitionDelay:"200ms"}}>
								<div className="check"></div>Choose up to 3 artists
							</li>
							<li className="check_card" style={{transitionDelay:"300ms"}}>
								<div className="check"></div>Standard audio quality
							</li>
							<li className="check_card" style={{transitionDelay:"400ms"}}>
								<div className="check"></div>Ads between songs
							</li>
							<li className="check_card" style={{transitionDelay:"500ms"}}>
								<div className="check"></div>Skip 6 songs per hour
							</li>
							<li className="check_card" style={{transitionDelay:"600ms"}}>
								<div className="check"></div>Mobile & web access
							</li>
						</ul>
						<button className="sub-btn dark btn1 nav_btn">Get Started Free</button>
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
							<li className="check_card" style={{transitionDelay:"200ms"}}>
								<div className="check check-grad"></div>Unlimited artists
							</li>
							<li className="check_card" style={{transitionDelay:"300ms"}}>
								<div className="check check-grad"></div>High-fidelity audio
								quality
							</li>
							<li className="check_card" style={{transitionDelay:"400ms"}}>
								<div className="check check-grad"></div>Ad-free listening
							</li>
							<li className="check_card" style={{transitionDelay:"500ms"}}>
								<div className="check check-grad"></div>Unlimited skips
							</li>
							<li className="check_card" style={{transitionDelay:"600ms"}}>
								<div className="check check-grad"></div>Offline downloads
							</li>
							<li className="check_card" style={{transitionDelay:"700ms"}}>
								<div className="check check-grad"></div>Voice control
							</li>
							<li className="check_card" style={{transitionDelay:"800ms"}}>
								<div className="check check-grad"></div>Exclusive artist content
							</li>
							<li className="check_card" style={{transitionDelay:"900ms"}}>
								<div className="check check-grad"></div>Early access to new
								releases
							</li>
						</ul>
						<button className="sub-btn grad btn2 nav_btn">Start Free Trial</button>
					</div>
				</div>
			</div>
		</section>
	);
};


export default Subscription