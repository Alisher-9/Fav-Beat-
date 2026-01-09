import "./work.css";
import { useScrollReveal } from "../../pages/animation/animation";

const works = [
	{
		number: "1",
		icon:<i class='bx bx-user-plus'></i>,
		title: "Pick your favorite artists",
		text: "Select the musicians you love. Build your personal roster of talent.",
	},
	{
		number: "2",
		icon: <i class='bx bx-music'></i>,
		title: "Play only their songs",
		text: "Every track is from your chosen artists. No surprises, no filler.",
	},
	{
		number: "3",
		icon: <i class='bx bx-headphone' ></i>,
		title: "Enjoy distraction-free music",
		text: "Immerse yourself in a pure listening experience. Just you and the music.",
	},
];

const Work_app = () => {
	useScrollReveal()
	return (
		<>
			<section className="section_1">
				<div className="container">
					<h1 className="work_title">How It Works</h1>
					<p className="work_descrption">Three simple steps to your perfect music experience</p>
					<div className="work_content">
						{works.map((work, index) => (
							<div className="work_card" key={index} style={{transitionDelay:`${index * 300}ms`}}>
								<h3 className="work_card-number number">{work.number}</h3>
								<div className="work_card-icon card_icon">{work.icon}</div>
								<h2 className="work_card-title all_title">{work.title}</h2>
								<p className="work_card-text">{work.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default Work_app;
