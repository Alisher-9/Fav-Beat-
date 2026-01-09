import "./contact.css";
import { useScrollReveal } from "../animation/animation";

const input = [
	{
		type: "text",
		placeholder: "John Doe",
		label: "Your Name",
	},
	{
		type: "email",
		placeholder: "your@email.com",
		label: "Email Address",
	},
	{
		type: "text",
		placeholder: "How can we help?",
		label: "Subject",
	},
];

const infarmation = [
	{
		icon: <i class="bxr  bx-envelope"></i>,
		title:"Email",
		text1:"support@solotune.com",
		text2:"hello@solotune.com"
	},
	{
		icon: <i class="bxr  bx-phone"></i>,
		title:"Phone",
		text1:"+1 (555) 123-4567",
		text2:"Mon-Fri, 9am-6pm PST"
	},
	{
		icon: <i class="bxr  bx-location"></i>,
		title:"Office",
		text1:"123 Music Street San Francisco, CA 94102",
		text2:"United States"
	}
]		
const icons = [
	{
		icon:<i class="bx bxl-instagram"></i>
	},
	{
		icon:<i class="bx bxl-twitter"></i>
	},
	{
		icon:<i class="bx bxl-instagram"></i>
	}
]

const ContactPage = () => {
	useScrollReveal();
	return (
		<>
			<section className="contact">
				<div className="container">
					<h1 className="voise_title all_title">
						Get in <span> Touch</span>
					</h1>
					<p className="about_text all_text">
						Have a question, feedback, or just want to say hello? We'd love to
						hear from you.
					</p>

					<div className="contact_cards">
						<form className="contact_inp_card">
							<h4 className="contact_title">Send us a message</h4>
							{input.map((inp, index) => (
								<div className="inp_card" key={index} style={{transitionDelay:`${index * 200}ms`}}>
									<label htmlFor="" className="contact_label"  style={{transitionDelay:`${index * 300}ms`}}> {inp.label} </label>
									<input type={inp.type} className="contact_inp"  style={{transitionDelay:`${index * 200}ms`}} placeholder={inp.placeholder}/>
								</div>
							))}
							<label htmlFor="" className="contact_label"  style={{transitionDelay:`800ms`}}>Message</label>
							<textarea name="" id="" placeholder="Tell us more about your inquiry..." className="contact_inp" style={{transitionDelay:`900ms`}}></textarea>
							
							<button className="nav_btn btn2 contact_btn" type="submit">
								<i class="bxr  bx-paper-plane"></i> Send Massege
							</button>
						</form>

						<div className="contact_inf_card">
							<h4 className="contact_title">Contact Information</h4>
							<p className="inf_card_text all_text">
								Feel free to reach out through any of these channels. We
								typically respond within 24 hours.
							</p>

							{infarmation.map((inf, index) => (
								<div className="inf_card" key={index} style={{transitionDelay:`${index * 200}ms`}}>
									<div className="inf_card_hol">{inf.icon}</div>
									<div className="inf_card_lorem">
										<h4 className="inf_card_title">{inf.title}</h4>
										<h6 className="inf_card_link">{inf.text1}</h6>
										<h6 className="inf_card_link">{inf.text2}</h6>
									</div>
								</div>
							))}

							<hr />
							<p className="inf_card_text all_text">Follow us on social media</p>
							<div className="social_cards">

							{icons.map((icon, index) => (
								<div className="social_card" key={index} style={{transitionDelay:`${index * 200}ms`}}>{icon.icon}</div>
							))}
							</div>

							<div className="quick_card">
								<h4 className="quick_title">Looking for quick answers?</h4>
								<p className="quick_text">
									Check out our FAQ section for instant answers to common
									questions.
								</p>
								<button className="quick_btn">Visit FAQ</button>
							</div>
						</div>
					</div>
					<div className="map_card">
						<i class="bxr  bx-location"></i>
						<p className="map_card_text">Interactive map would go here</p>
					</div>
				</div>
			</section>
		</>
	);
};

export default ContactPage;
