import "./SignIn.css";
import { Link } from "react-router-dom";
import logo from "../../img/logo1.png";
import { useScrollReveal } from "../animation/animation";

const SignIn = () => {
	useScrollReveal();
	return (
		<>
			<section className="signIn">
				<div className="container">
					<Link to="/" className="logo_link">
						<img src={logo} alt="logo" className="logo" />
						<span>Fav Beat</span>
					</Link>
					<form className="in_form">
						<h3 className="in_title all_title">Welcome Back</h3>
						<p className="in_text all_text">Sign in to continue to your music</p>
						<div className="inP_card">
							<label htmlFor="" className="in_label">Email</label>
							<div className="inp_icon_card">
								<input type="text" className="in_inp" placeholder="your@email.com"/>
								<i class="bxr  bx-envelope"></i>
							</div>
						</div>
						<div className="inP_card">
							<label htmlFor="" className="in_label">
								Password
							</label>
							<div className="inp_icon_card">
								<input
									type="password"
									className="in_inp"
									placeholder="••••••••••••••"
								/>
								<i class="bxr  bx-lock"></i>
							</div>
						</div>
						<div className="in_card_quiz">
							<div className="in_chek">
								<input type="checkbox" id="me" />
								<label htmlFor="me">Remember me</label>
							</div>
							<Link to={"/"}>Forget Password?</Link>
						</div>
						<button className="nav_btn btn2">Sign In</button>
						<h4 className="small_title">Or contiune with</h4>
						<button className="in_btn nav_btn btn1">
							Contiune with Google
						</button>
						<h5 className="in_link_card">
							Don't have an account? <Link to="/signUp">Sign up</Link>
						</h5>
					</form>
				</div>
			</section>
		</>
	);
};

export default SignIn;
