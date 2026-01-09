import { BrowserRouter, Routes, Route } from "react-router-dom";
import VoisePage from "./pages/voise_control/voise";
import House from "./pages/home/home";
import Navbar from "./header/navbar/nav";
import Footer from "./footer/footer";
import PricingPage from "./pages/pricing/pricing";
import AboutPage from "./pages/about/about";
import ContactPage from "./pages/contact/contact";
import SignIn from "./pages/SignIn/SignIn";
import SignUp from "./pages/SignUp/SignUp";

function App() {

  return (
    <>
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path="/" element={<House />} />
        <Route path="/voise" element={<VoisePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
