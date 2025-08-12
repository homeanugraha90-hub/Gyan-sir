import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img1 from "../../../public/image_01.jpg"
import img2 from "../../../public/image_02.jpg"
import img3 from "../../../public/image_03.jpg"
import Updateds from "./Updateds";
import Blogs from "./Blogs";
import Categories from "./Categories";
import Explore from "./Explore";
import HealthNews from "./HealthNews";
import Faq from "./Faq";



const images = [
  img1,
  img2,
  img3
]; // replace with your image paths

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 5000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div>

   
    <section className="relative h-screen w-full overflow-hidden">
      {/* Animated background image slider */}
      <AnimatePresence>
        <motion.div
          key={currentIndex}
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: "0%", opacity: 1 }}
          exit={{ x: "-100%", opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url(${images[currentIndex]})`,
          }}
        />
      </AnimatePresence>

      {/* Overlay to darken image */}
      <div className="absolute inset-0  z-10" />

      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative z-20 flex flex-col items-center justify-center text-center text-[#181717] h-full px-4"
      >
        <p className="uppercase text-sm tracking-widest mb-2">
          Feminine Blog & Lifestyle
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          You'll learn everything <br /> from us
        </h1>
        <p className="max-w-xl text-base md:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
      </motion.div>




    </section>
      {/* Latest Updates */}
      <Updateds/>

     {/* Blog Post  */}
      <Blogs/>

 
 {/* Cotegories */}
     <Categories/>

 
 {/* Explores */}
  <Explore/>

  {/* Health News */}
  <HealthNews/>

  {/* FAQ Section */}
  <Faq />

     </div>
  );
};

export default Home;
