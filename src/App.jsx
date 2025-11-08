import About from "./components/About";
import Campus from "./components/Campus";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/hero";
import Navbar from "./components/Navbar";
import Programs from "./components/Programs";
import Testimonials from "./components/Testimonials";
import Title from "./components/Title";
import VideoPlayer from "./components/VideoPlayer";
import {useState} from 'react'
const App = () => {
  const [play, setplay] = useState(false);

  return (
    <div className="bg-[#f5f5f5] ">
      <Navbar />
      <Hero />
      <div className="container px-36">
        <Title subtitle="Our PROGRAM" title="What We Offer" />
        <Programs />
        <About setplay={setplay} />
        <Title subtitle="GALLERY" title="Campus Photos" />
        <Campus />
        <Title subtitle="testimonials" title="What Student Says" />
        <Testimonials />
        <Title subtitle="contact us" title="Get in Touch" />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer play={play} setplay={setplay} />
    </div>
  );
};

export default App;
