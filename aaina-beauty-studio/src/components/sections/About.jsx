import { motion } from "framer-motion";
import {
  Award,
  Clock,
  Gem,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  Heart,
  Crown,
  BadgePercent,
  TrendingUp,
  MessageCircle,
} from "lucide-react";

/* ─── shared animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

/* ─── data ─── */
const features = [
  { icon: Award, label: "Award-Winning Experts" },
  { icon: Clock, label: "5+ Years Experience" },
  { icon: Gem, label: "Luxury Products" },
  { icon: ShieldCheck, label: "Clean & Hygienic" },
];

const whyChooseCards = [
  {
    icon: CheckCircle,
    title: "Certified Beauty Experts",
    desc: "Our team of certified professionals brings years of expertise",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    desc: "We use only internationally acclaimed luxury beauty products",
  },
  {
    icon: Heart,
    title: "Bridal Specialists",
    desc: "Specializing in creating your perfect bridal look",
  },
  {
    icon: Crown,
    title: "Luxury Experience",
    desc: "Indulge in a premium salon experience like no other",
  },
  {
    icon: BadgePercent,
    title: "Affordable Pricing",
    desc: "Luxury beauty services at competitive prices",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Environment",
    desc: "Maintaining the highest standards of cleanliness",
  },
  {
    icon: TrendingUp,
    title: "Latest Beauty Trends",
    desc: "Always updated with the latest global beauty trends",
  },
  {
    icon: MessageCircle,
    title: "Personalized Consultation",
    desc: "Customized beauty solutions for every client",
  },
];

/* ─── Section Heading ─── */
function SectionHeading({ title, light = false }) {
  return (
    <motion.div
      className="text-center mb-14 lg:mb-16"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2
        className={`font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold ${light ? "text-white" : "text-[#222222]"}`}
      >
        {title}
      </h2>
      <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37]" />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   ABOUT SECTION
   ══════════════════════════════════════════════════════════════════ */
function AboutSection() {
  return (
    <section id="about" className="bg-[#FFF8F2] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Us" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div
            className="relative"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
              alt="Aaina Beauty Studio Interior"
              className="rounded-2xl shadow-xl w-full object-cover aspect-[4/5]"
              whileHover={{ rotate: 1.5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            />
            
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl border-2 border-[#B76E79]/20 -z-10" />
          </motion.div>

          
          <motion.div
            className="space-y-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p
              className="font-poppins text-sm uppercase tracking-[0.2em] text-[#B76E79] font-semibold"
              variants={fadeUp}
            >
              Welcome to Aaina Beauty Studio
            </motion.p>

            <motion.h3
              className="font-playfair text-3xl lg:text-4xl font-bold text-[#222222] leading-snug"
              variants={fadeUp}
            >
              Where Beauty Dreams Come True
            </motion.h3>

            <motion.p
              className="font-poppins text-[#666666] leading-relaxed text-base lg:text-lg"
              variants={fadeUp}
            >
              Nestled in the heart of Kathmandu, Aaina Beauty Studio &amp; Academy
              is your premier destination for transformative beauty experiences.
              Our passionate team of certified beauty professionals combines
              artistry with the finest luxury products to reveal your most
              radiant self. Whether you desire a stunning bridal makeover, a
              rejuvenating facial, or professional training, we craft every
              visit into an unforgettable journey of elegance and self-care.
            </motion.p>

            
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
              variants={staggerContainer}
            >
              {features.map(({ icon: Icon, label }) => (
                <motion.div
                  key={label}
                  className="flex items-center gap-3"
                  variants={fadeUp}
                >
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#B76E79]/10 flex items-center justify-center">
                    <Icon size={18} className="text-[#B76E79]" />
                  </span>
                  <span className="font-poppins text-[#222222] text-sm font-medium">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   WHY CHOOSE US SECTION
   ══════════════════════════════════════════════════════════════════ */
function WhyChooseSection() {
  return (
    <section className="bg-[#FFFFFF] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Why Choose Us" />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {whyChooseCards.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              className="group bg-white rounded-xl p-6 shadow-md border border-[#F8D7DA]/30 hover:shadow-xl hover:shadow-[#B76E79]/15 transition-colors duration-300"
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#B76E79]/10 to-[#D4AF37]/10 mb-4">
                <Icon size={22} className="text-[#B76E79]" />
              </span>
              <h4 className="font-playfair text-lg font-semibold text-[#222222] mb-2">
                {title}
              </h4>
              <p className="font-poppins text-[#666666] text-sm leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── default export combines both sections ─── */
export default function About() {
  return (
    <>
      <AboutSection />
      <WhyChooseSection />
    </>
  );
}
