import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import UploadReview from "./components/UploadReview";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Reviews />
      <UploadReview />
      <Cart />
      <Footer />
    </Router>
  );
}