import { motion } from "framer-motion";
import { Sparkles, Star, Heart, Flower2 } from "lucide-react";

const floatingVariants = {
  animate: (i) => ({
    y: [0, -20, 0],
    x: [0, i % 2 === 0 ? 10 : -10, 0],
    rotate: [0, i % 2 === 0 ? 15 : -15, 0],
    opacity: [0.3, 0.7, 0.3],
    transition: {
      duration: 4 + i * 0.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const floatingIcons = [
  { Icon: Sparkles, className: "top-[15%] left-[8%]", size: 28, delay: 0 },
  { Icon: Star, className: "top-[20%] right-[12%]", size: 24, delay: 1 },
  { Icon: Heart, className: "bottom-[25%] left-[10%]", size: 22, delay: 2 },
  { Icon: Flower2, className: "top-[40%] right-[6%]", size: 30, delay: 3 },
  { Icon: Sparkles, className: "bottom-[15%] right-[15%]", size: 20, delay: 4 },
  { Icon: Star, className: "top-[60%] left-[5%]", size: 18, delay: 5 },
];

const decorativeCircles = [
  { className: "top-[10%] right-[20%]", size: 80, delay: 0 },
  { className: "bottom-[20%] left-[15%]", size: 60, delay: 2 },
  { className: "top-[50%] right-[30%]", size: 40, delay: 4 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80')",
        }}
      />


      <div className="absolute inset-0 bg-gradient-to-b from-[#3a2a2e]/90 via-[#2d1f22]/85 to-[#222222]/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#9a5a63]/30 to-transparent" />


      {decorativeCircles.map((circle, index) => (
        <motion.div
          key={`circle-${index}`}
          className={`absolute ${circle.className} rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5`}
          style={{ width: circle.size, height: circle.size }}
          custom={circle.delay}
          variants={floatingVariants}
          initial="animate"
          animate="animate"
        />
      ))}


      {floatingIcons.map((item, index) => (
        <motion.div
          key={`icon-${index}`}
          className={`absolute ${item.className} text-[#d4919a]/40 hidden md:block`}
          custom={item.delay}
          variants={floatingVariants}
          initial="animate"
          animate="animate"
        >
          <item.Icon size={item.size} />
        </motion.div>
      ))}


      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        <motion.h1
          className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          style={{ textShadow: "0 4px 30px rgba(0,0,0,0.5)" }}
          variants={itemVariants}
        >
          Where Beauty Meets{" "}
          <span className="bg-gradient-to-r from-[#d4919a] to-[#D4AF37] bg-clip-text text-transparent">
            Perfection
          </span>
        </motion.h1>


        <motion.p
          className="font-playfair text-lg sm:text-xl md:text-2xl text-white/80 max-w-full mx-auto mb-10 leading-relaxed tracking-wide sm:whitespace-nowrap"
          variants={itemVariants}
        >
          Luxury Beauty Studio and Premier Makeup Academy in Kathmandu.
        </motion.p>


        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          variants={itemVariants}
        >
          <a
            href="https://wa.me/9779861575600?text=Hi%20Aaina%20Beauty%20Studio!%20I'd%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center px-10 sm:px-14 py-4.5 sm:py-5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F2B2A0] to-[#B76E79] text-base sm:text-lg font-semibold text-white tracking-wide shadow-[0_18px_44px_rgba(183,110,121,0.28)] hover:shadow-[0_22px_54px_rgba(183,110,121,0.35)] transition-all duration-300"
          >
            Book Appointment
          </a>
          <a
            href="#services"
            className="inline-flex w-full sm:w-auto items-center justify-center px-10 sm:px-14 py-4.5 sm:py-5 rounded-2xl border border-white/25 bg-white/5 text-base sm:text-lg font-semibold text-white tracking-wide hover:border-white hover:bg-white/15 transition-all duration-300"
          >
            Explore Services
          </a>
        </motion.div>
      </motion.div>


      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FFF8F2] to-transparent" />
    </section>
  );
}
