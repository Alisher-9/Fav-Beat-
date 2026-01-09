import "./nav.css";
import { Link } from "react-router-dom";
import logo from "../../img/logo1.png";
import { useState } from "react";
import { useScrollReveal } from "../../pages/animation/animation";



const Navbar = () => {
	const [open, setOpen] = useState(false);
	
	const closeNav = () => {
		setOpen(false);
	};
	
	const toggleMenu = () => {
		setOpen((prev) => !prev);
	};
	
	
	useScrollReveal()
	return (
		<nav className="nav">
			<div className="container">
				<Link to="/" className="logo_link"><img src={logo} alt="logo" className="logo" /><span>Fav Beat</span></Link>

				<ul className="nav_list">
					<li className="nav_item">
						<Link to="/voise" className="nav_link" style={{transitionDelay:"300ms"}}>
							Voise Control
						</Link>
					</li>
					<li className="nav_item">
						<Link to="/pricing" className="nav_link" style={{transitionDelay:"500ms"}}>
							Pricing
						</Link>
					</li>
					<li className="nav_item">
						<Link to="/about" className="nav_link" style={{transitionDelay:"700ms"}}>
							About
						</Link>
					</li>
					<li className="nav_item">
						<Link to="/contact" className="nav_link" style={{transitionDelay:"900ms"}}>
							Contact
						</Link>
					</li>
				</ul>

				<ul className="nav_btns">
					<li className="nav_item-btn">
						<Link to="/signin" className="nav_btn-link">
							<button className="nav_btn btn1" style={{transitionDelay:"400ms"}} >Sign In</button>
						</Link>
					</li>
					<li className="nav_item-btn">
						<Link to="/signup" className="nav_btn-link">
							<button className="nav_btn btn2" style={{transitionDelay:"600ms"}}>Get Started</button>
						</Link>
					</li>
				</ul>

				<div className="nav_respons">
					<div
						className={`nav_cover ${open ? "show" : "hide"}`}
						onClick={closeNav}
					></div>

					<div onClick={toggleMenu} className="nav_icon">
						{open ? (
							<i className="bx bx-x"></i> // close (X) icon
						) : (
							<i className="bx bx-menu"></i> // menu icon
						)}
					</div>

					<div className={`nav_respons-links ${open ? "show" : "hide"}`}>
						<ul className="nav_respons-list">
							<li className="nav_respons-item">
								<Link to="/voise" className="nav_respons-link">
									Voise Control
								</Link>
							</li>
							<li className="nav_respons-item">
								<Link to="/pricing" className="nav_respons-link">
									Pricing
								</Link>
							</li>
							<li className="nav_respons-item">
								<Link to="/about" className="nav_respons-link">
									About
								</Link>
							</li>
							<li className="nav_respons-item">
								<Link to="/contact" className="nav_respons-link">
									Contact
								</Link>
							</li>
						</ul>

						<ul className="nav_respons-btns">
							<li className="nav_respons-item-btn">
								<Link to="/signin" className="nav_respons-btn-link">
									<button className="nav_respons-btn btn1">Sign In</button>
								</Link>
							</li>
							<li className="nav_respons-item-btn">
								<Link to="/signup" className="nav_respons-btn-link">
									<button className="nav_respons-btn btn2">Get Started</button>
								</Link>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
