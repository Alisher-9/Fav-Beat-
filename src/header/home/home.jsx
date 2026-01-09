import "./home.css";
import { useScrollReveal } from "../../pages/animation/animation";

const Home = () => {
    useScrollReveal()
	return (
		<>
            <header className="header">
                <div className="container">
                    <div className="header_content">
                        <h3 className="header_description"><i class='bxr  bx-sparkles-alt'></i>  Your music. Your way. Nothing else.</h3>
                        <h1 className="header_title header_animation" style={{transitionDelay:"300ms"}}>Choose your. favorite artists. <span>Hear only them.</span></h1>
                        <p className="header_text header_animation"  style={{transitionDelay:"700ms"}}>No random songs. No mixed playlists. Just pure, focused listening from the artists you love. Welcome to your personal music sanctuary.</p>
                        <div className="header_btns">
                            <a href="#"><button className="header_btn nav_btn btn1"  style={{transitionDelay:"200ms"}}>Try SoloTune Free</button></a>
                            <a href="#"><button className="header_btn nav_btn btn2"  style={{transitionDelay:"400ms"}}>Choose Your Artists</button></a>
                        </div>
                    </div>
                </div>
            </header>
			
		</>
	);
};

export default Home;
