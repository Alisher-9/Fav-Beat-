import "./speak.css";
import { useScrollReveal } from "../../pages/animation/animation";

const Speak = () => {
	useScrollReveal()
	return (
		<>
			<section className="speak">
				<div className="container">
					<div className="grid">
						<div className="left">
							<div className="badge">
								<span className="icon">✨</span>
								<span>Voice-Powered Control</span>
							</div>
							<h2 className="title"> Just speak, and{" "} <span className="gradient-text">we'll play</span></h2>
							<p className="subtitle"> Control your music hands-free. Simply say "Play only Konsta songs" and SoloTune responds instantly. </p>
							<div className="list">
								<div className="list-item" style={{transitionDelay:"200ms"}}>
									<div className="dot dot-purple"></div>
									<div>
										<p className="list-title">"Play only Taylor Swift"</p>
										<p className="list-sub">Instant artist-only playback</p>
									</div>
								</div>

								<div className="list-item" style={{transitionDelay:"500ms"}}>
									<div className="dot dot-blue"></div>
									<div>
										<p className="list-title">"Switch to Billie Eilish"</p>
										<p className="list-sub">Seamless artist switching</p>
									</div>
								</div>

								<div className="list-item" style={{transitionDelay:"700ms"}}>
									<div className="dot dot-cyan"></div>
									<div>
										<p className="list-title">"Add Drake to my rotation"</p>
										<p className="list-sub">Expand your artist lineup</p>
									</div>
								</div>
							</div>
						</div>
						<div className="right" style={{transitionDelay:"800ms"}}>
							<div className="glow"></div>
							<div className="mic-pulse"></div>
							<div className="card">
								<div className="mic-wrapper">
									<div className="mic-circle"><i class='bx bx-microphone'></i></div>
								</div>
								<div className="you-said">
									<p>You said:</p>
									<p className="said-text">"Play only Konsta songs"</p>
								</div>
								<div className="response">
									<div className="bars">
										<div className="bar bar1"></div>
										<div className="bar bar2"></div>
										<div className="bar bar3"></div>    
									</div>
									<p className="now-playing">Now Playing</p>
									<p className="resp-title">Playing all Konsta tracks</p>
									<p className="resp-sub">127 songs in queue</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default Speak;
