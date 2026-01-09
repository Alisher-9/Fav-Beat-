import "./think.css";

const Testimonials = () => {
	const testimonials = [
		{
			name: "Sarah Johnson",
			role: "Music Enthusiast",
			avatar: "SJ",
			rating: 5,
			sec:1,
			text: "Finally a music app that plays only who I love. No more skipping random songs I didn't ask for. SoloTune gets me.",
		},
		{
			name: "Michael Chen",
			role: "Podcast Host",
			avatar: "MC",
			rating:5,
			sec:2,
			text: "As someone who focuses deeply on specific artists, this is exactly what I needed. The voice control is brilliant!",
		},
		{
			name: "Emma Williams",
			role: "Fitness Trainer",
			avatar: "EW",
			rating:5,
			sec:3,
			text: "I used to spend so much time curating playlists. Now I just pick my artists and let SoloTune do the rest. Game changer.",
		},
	];

	return (
		<section className="testi-section">
			<div className="testi-container">
				<div className="testi-header">
					<h2 className="testi-title work_title">Loved by Music Fans</h2>
					<p className="testi-subtitle work_descrption">
						Join thousands who've found their perfect listening experience
					</p>
				</div>

				<div className="testi-grid">
					{testimonials.map((t) => (
						<div key={t.name} className="testi-card" style={{transitionDelay:`${t.sec * 300}ms`}}>
							<div className="testi-stars">
								{[...Array(t.rating)].map((_, i) => (
									<span key={i} className="testi-star">
										★
									</span>
								))}
							</div>

							<p className="testi-text">"{t.text}"</p>

							<div className="testi-author">
								<div className="testi-avatar">{t.avatar}</div>
								<div>
									<p className="testi-name">{t.name}</p>
									<p className="testi-role">{t.role}</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default Testimonials