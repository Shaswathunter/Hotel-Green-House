import HeroSlider from "../../components/HeroSlider/HeroSlider";
import AboutSection from "../../pages/About/About";
import WhyChooseUs from "./WhyChooseUs";
import FeaturedRooms from "./FeaturedRooms";
import Gallery from "../Gallery/Gallery";
import ReviewsSection from "../Reviews/ReviewSection";
import Contact from "../Contact/Contact";
import useGsapAnimations from "../../hooks/useGsapAnimation";

const Home = () => {
  useGsapAnimations();

  return (
   <>
  <div className="-mt-16 md:-mt-20">
    <HeroSlider />
  </div>

  <main>
    <AboutSection />
    <WhyChooseUs />
    <FeaturedRooms />
   <Gallery />
    <ReviewsSection />
    <Contact />
  </main>
</>
  );
};

export default Home;