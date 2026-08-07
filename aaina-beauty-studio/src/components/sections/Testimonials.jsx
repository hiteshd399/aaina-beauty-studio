import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const colors = {
  roseGold: "#B76E79",
  champagneGold: "#D4AF37",
  darkText: "#222222",
  lightText: "#666666",
  softPink: "#F8D7DA",
  cream: "#FFF8F2",
};

const gradientLine = "linear-gradient(135deg, " + colors.roseGold + ", " + colors.champagneGold + ")";
const gradientLine90 = "linear-gradient(90deg, " + colors.roseGold + ", " + colors.champagneGold + ")";
const borderRose = "1px solid rgba(183, 110, 121, 0.2)";
const borderRose25 = "1px solid rgba(183, 110, 121, 0.25)";

const testimonials = [
  {
    name: "Srijana Shrestha",
    text: "Aaina Beauty Studio gave me the perfect bridal look! The team was incredibly professional and made me feel like a queen on my wedding day. The makeup lasted the entire celebration without any touch-ups needed.",
    rating: 5,
  },
  {
    name: "Priya Tamang",
    text: "I've been coming here for hair treatments for over a year now and the results are always amazing. My hair has never been healthier. The staff is friendly and the ambiance is so relaxing and luxurious.",
    rating: 5,
  },
  {
    name: "Anita Maharjan",
    text: "The hair spa treatment here is heavenly! I go every month and it's become my self-care ritual. The products they use are top quality and you can feel the difference from the very first session.",
    rating: 5,
  },
  {
    name: "Rita Gurung",
    text: "Enrolled in their beauty academy course and it was the best decision of my career. The instructors are patient, knowledgeable, and truly passionate about teaching. I now work as a professional makeup artist!",
    rating: 5,
  },
  {
    name: "Deepika Rai",
    text: "Had my mehendi done for my sister's wedding and it was absolutely stunning! The designs were intricate and beautiful. Everyone at the wedding couldn't stop complimenting my hands. Highly recommend!",
    rating: 5,
  },
  {
    name: "Kristi Basnet",
    text: "Best nail art in Kathmandu, hands down! The attention to detail is incredible and they always have the latest designs. The salon itself is beautiful and clean. Five stars all the way!",
    rating: 5,
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.95,
  }),
};

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center justify-center gap-1 mb-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={20}
          fill={i < rating ? colors.champagneGold : "none"}
          stroke={i < rating ? colors.champagneGold : colors.lightText}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const goNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const interval = setInterval(goNext, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: colors.cream }}
    >
      
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: colors.roseGold }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: colors.champagneGold }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="font-['Playfair_Display',serif] text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
            style={{ color: colors.darkText }}
          >
            What Our Clients Say
          </h2>

          
          <div className="flex items-center justify-center mb-6">
            <div
              className="h-[2px] w-16 rounded-full"
              style={{ backgroundColor: colors.champagneGold }}
            />
            <div
              className="h-3 w-3 rounded-full mx-3"
              style={{ background: gradientLine }}
            />
            <div
              className="h-[2px] w-16 rounded-full"
              style={{ backgroundColor: colors.champagneGold }}
            />
          </div>

          
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium mb-4"
            style={{
              backgroundColor: "rgba(183, 110, 121, 0.1)",
              color: colors.roseGold,
              border: borderRose25,
            }}
          >
            <span className="text-base">⭐</span>
            <span>5.0 / 5.0</span>
            <span
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: colors.roseGold }}
            />
            <span>20+ Happy Clients</span>
          </div>

          
          <p
            className="text-base lg:text-lg mt-3"
            style={{ color: colors.lightText }}
          >
            Real reviews from our valued clients
          </p>
        </motion.div>

        
        <div className="relative max-w-3xl mx-auto">
          
          <button
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="absolute -left-2 sm:-left-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:scale-110 cursor-pointer"
            style={{
              backgroundColor: "white",
              border: borderRose,
              color: colors.roseGold,
            }}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={goNext}
            aria-label="Next testimonial"
            className="absolute -right-2 sm:-right-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:scale-110 cursor-pointer"
            style={{
              backgroundColor: "white",
              border: borderRose,
              color: colors.roseGold,
            }}
          >
            <ChevronRight size={22} />
          </button>

          
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg relative"
              >
                
                <div
                  className="absolute top-6 right-8 opacity-[0.07] pointer-events-none"
                  style={{ color: colors.roseGold }}
                >
                  <Quote size={100} strokeWidth={1} />
                </div>

                
                <div
                  className="absolute top-0 left-8 right-8 h-1 rounded-b-full"
                  style={{ background: gradientLine90 }}
                />

                <div className="relative z-10">
                  <StarRating rating={testimonials[currentIndex].rating} />

                  <p
                    className="font-['Playfair_Display',serif] italic text-lg sm:text-xl leading-relaxed mb-8 text-center"
                    style={{ color: colors.darkText }}
                  >
                    &ldquo;{testimonials[currentIndex].text}&rdquo;
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
                      style={{ background: gradientLine }}
                    >
                      {getInitials(testimonials[currentIndex].name)}
                    </div>

                    <div>
                      <p
                        className="font-bold text-base"
                        style={{ color: colors.darkText }}
                      >
                        {testimonials[currentIndex].name}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: colors.lightText }}
                      >
                        Verified Client
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={"Go to testimonial " + (index + 1)}
                className="transition-all duration-300 rounded-full cursor-pointer"
                style={{
                  width: index === currentIndex ? 28 : 10,
                  height: 10,
                  backgroundColor:
                    index === currentIndex
                      ? colors.roseGold
                      : "rgba(183, 110, 121, 0.25)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
