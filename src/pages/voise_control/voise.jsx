import "./voise.css";
import { useScrollReveal } from "../animation/animation";

const list = [
	{
		who: "Play only Konsta songs",
		text: "Start playing all songs from Konsta",
		btn: "Playback",
	},
	{
		who: "Switch to Billie Eilish",
		text: "Change to Billie Eilish's music",
		btn: "Artist",
	},
	{
		who: "Pause music",
		text: "Pause the current track",
		btn: "Control",
	},
	{
		who: "Skip to next song",
		text: "Skip to the next track in queue",
		btn: "Control",
	},
	{
		who: "Add Drake to my rotation",
		text: "Add Drake to your artist lineup",
		btn: "Artist",
	},
	{
		who: "Play my favorites",
		text: "Start playing your liked songs",
		btn: "Playback",
	},
];

const cards = [
	{
		icon: <i class='bxr  bx-volume-full'></i>,
		title: "Natural Language",
		text: "Speak naturally. No need to memorize specific commands or phrases.",
	},
	{
		icon: <i class='bxr  bx-play'></i> ,
		title: "Hands-Free",
		text: "Control your music while driving, cooking, or working out.",
	},
	{
		icon: <i class='bxr  bx-sparkles-alt'></i> ,
		title: "Smart Understanding",
		text: "Speak naturally. No need to memorize specific commands or phrases.",
	},
];

const VoisePage = () => {
	useScrollReveal()
	return (
		<>
			<section className="voise">
				<div className="container">
					<h5 className="voise_descrpiton">
						<i class='bxr  bx-sparkles-alt'></i> 
						AI-Powered Voice Control
					</h5>
					<h1 className="voise_title all_title">
						Control Your Music <span>With Your Voice</span>
					</h1>
					<p className="voise_text all_text">
						Say goodbye to buttons and screens. Just speak naturally and
						SoloTune understands exactly what you want.
					</p>

					<div className="voise_content">
						<div className="voise_card">
							<div className="voise_icon">
								<i class="bx bx-microphone"></i>
							</div>
							<h3 className="voise_card-text">
								<span>Tap to speak</span>
							</h3>
						</div>
						<ul className="voise_list">
							<h4 className="voise_list-title">Try These Commands</h4>
							{list.map((card, index) => (
								<li className="vlist_card vlist" key={index} style={{transitionDelay:`${index * 200}ms`}}>
									<a href="#" className="vlist_card-link">
										<div className="vlist_card-txts">
											<h5 className="vlist_card-who">{card.who}</h5>
											<p className="vlist_card-descrption">{card.text}</p>
										</div>
									</a>
									<button className="vlist_card-btn">{card.btn}</button>
								</li>
							))}
						</ul>
					</div>
						<h2 className="page_title">Why Voice Control?</h2>
						<ul className="voise_cards">
							{cards.map((card, index) => (
								<li className="v_card" key={index} style={{transitionDelay:`${index * 200}ms`}}>
									<a href="#" className="v_card-link">
										<button className="v_card-btn">{card.icon}</button>
										<h5 className="v_card-who">{card.title}</h5>
										<p className="v_card-descrption">{card.text}</p>
									</a>
								</li>
							))}
						</ul>
				</div>
			</section>
		</>
	);
};

export default VoisePage;
