import "./about.css";
import { useScrollReveal } from "../animation/animation";
import ourImg from "../../img/our_mission.jpg";

const cards = [
	{
		icon: <i class="bxr  bx-heart"></i>,
		title: "Artist-Focused",
		text: "We believe in celebrating individual artists and their unique contributions to music.",
	},
	{
		icon: <i class="bxr  bx-group"></i>,
		title: "User-Centric",
		text: "Every feature is designed with the listener's experience and preferences in mind.",
	},
	{
		icon: <i class="bxr  bx-bullseye"></i>,
		title: "Intentional Listening",
		text: "We champion focused, distraction-free music experiences over algorithmic randomness.",
	},
];

const team = [
	{
		name: "Sarah Chen",
		role: "CEO & Co-Founder",
		image:
			"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
	},
	{
		name: "Marcus Johnson",
		role: "CTO & Co-Founder",
		image:
			"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
	},
	{
		name: "Emily Rodriguez",
		role: "Head of Product",
		image:
			"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
	},
	{
		name: "David Kim",
		role: "Lead Designer",
		image:
			"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
	},
];

const AboutPage = () => {
	useScrollReveal();
	return (
		<>
			<section className="about">
				<div className="container">
					<h5 className="voise_descrpiton">
						<i class="bxr  bx-sparkles-alt"></i>
						About SoloTune
					</h5>
					<h1 className="voise_title all_title">
						Music Streaming, <span> Reimagined</span>
					</h1>
					<p className="about_text all_text">
						SoloTune was created to give people a pure music experience — only
						the artists they love, nothing else. No algorithms pushing random
						tracks, no mixed playlists breaking your vibe. Just you and your
						favorite music.
					</p>

					<div className="about_our">
						<div className="mission_lorem">
							<h4 className="mission_title all_title">Our Mission</h4>
							<p className="mission_text all_text">
								<span>
									In a world of endless algorithmic recommendations and
									auto-generated playlists, we believe music lovers deserve a
									more intentional listening experience.
								</span>
								<span>
									SoloTune empowers you to curate your own musical universe by
									choosing exactly which artists you want to hear. No surprises,
									no distractions — just pure, focused listening from the
									musicians who move you.
								</span>
								<span>
									We're building the future of personalized music streaming, one
									artist at a time.
								</span>
							</p>
						</div>
						<div className="mission_img-card">
							<img src={ourImg} alt="" className="mission_img" />
						</div>
					</div>

					<div className="our_values">
						<h4 className="mission_title about_inTitle all_title">Our Values</h4>
						<p className="mission_text about_inText all_text">
							These principles guide everything we build at SoloTune
						</p>
						<ul className="voise_cards">
							{cards.map((card, index) => (
								<li className="v_card" key={index} style={{ transitionDelay: `${index * 200}ms` }}>
									<a href="#" className="v_card-link">
										<button className="v_card-btn">{card.icon}</button>
										<h5 className="v_card-who">{card.title}</h5>
										<p className="v_card-descrption">{card.text}</p>
									</a>
								</li>
							))}
						</ul>
					</div>

					<div className="team_card about_our">
						<h4 className="mission_title about_inTitle all_title">Meet the Team</h4>
						<p className="mission_text about_inText all_text">
							We're a passionate group of music lovers and technologists on a
							mission to transform how people experience music
						</p>
						<div className="team_cards">
							{team.map((t, index) => (
								<div className="teaam_card about_Heffec" key={index} style={{transitionDelay:`${index * 200}ms`}}>
									<div className="tCard_img">
									<img src={t.image} alt="" className="t_img" />
									</div>
									<h4 className="tCard_name">{t.name}</h4>
									<h5 className="tCard_job">{t.role}</h5>
								</div>
							))}
						</div>
					</div>

					<div className="stat_cards">
						{[
							{ value: "2M+", label: "Active Users" },
							{ value: "500K+", label: "Artists" },
							{ value: "50M+", label: "Songs Played" },
							{ value: "150+", label: "Countries" },
						].map((stat, index) => (
							<div key={index} className="stat_card about_Heffec" style={{transitionDelay:`${index * 200}ms`}}>
								<div className="stat_num">{stat.value}</div>
								<div className="stat_name">{stat.label}</div>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default AboutPage;
