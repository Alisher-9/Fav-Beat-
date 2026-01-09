import "./artist.css";
import artist_1 from "../../img/artist_1.jpg";
import artist_2 from "../../img/artist_2.jpg";
import artist_3 from "../../img/artist_3.jpg";
import artist_4 from "../../img/artist_4.jpg";

const Cards = [
	{
		name: "Konsta",
		genre: "Electronic Pop",
		songs: "127 songs",
		image: artist_1,
		color: "#8B5CF6, #EC4899",
	},
	{
		name: "Ed Sheeran",
		genre: "Pop & Acoustic",
		songs: "284 songs",
		image: artist_2,
		color: "#3B82F6, #06B6D4",
	},
	{
		name: "Billie Eilish",
		genre: "Alternative Pop",
		songs: "156 songs",
		image: artist_3,
		color: "#22C55E, #10B981",
	},
	{
		name: "The Weeknd",
		genre: "R&B & Soul",
		songs: "198 songs",
		image: artist_4,
		color: " #EF4444, #F97316",
	},
];

const Artist = () => {
	return (
		<>
			<section className="artist">
				<div className="container">
					<h1 className="artist_title work_title">Exclusive Artist Channels</h1>
					<p className="artist_text work_descrption">
						Each artist gets their own dedicated channel. Dive deep into their
						complete discography.
					</p>
					<div className="artist_content">
						{Cards.map((card, index) => (
							<a href="#" className="artist_card" key={index} style={{"--cardColor": card.color, transitionDelay: `${index * 200}ms`,}}>
								<div className="artist_overlay"></div>
								<div className="artist_play">
									<i className="bx bx-play"></i>
								</div>
								<img src={card.image} alt="" className="artist_card-img" />
								<h4 className="artist_card-name">{card.name}</h4>
								<p className="artist_card-type">{card.genre}</p>
								<p className="artist_card_number">{card.songs}</p>
							</a>
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default Artist;
