import { motion } from "framer-motion";
import {
  Palette,
  Heart,
  Scissors,
  Sun,
  Gem,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const courses = [
  {
    title: "Professional Makeup Training",
    description: "Master advanced makeup techniques for every occasion",
    icon: Palette,
  },
  {
    title: "Bridal Makeup Course",
    description: "Learn the art of stunning bridal transformations",
    icon: Heart,
  },
  {
    title: "Hair Styling Course",
    description: "From classic cuts to trending styles and updos",
    icon: Scissors,
  },
  {
    title: "Skincare Course",
    description: "In-depth training on facials, peels, and routines",
    icon: Sun,
  },
  {
    title: "Nail Art Course",
    description: "Creative nail designs, extensions, and gel techniques",
    icon: Gem,
  },
  {
    title: "Beautician Training",
    description: "Complete beauty professional training program",
    icon: Sparkles,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Academy() {
  return (
    <section
      id="academy"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#222222" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Beauty Academy
          </h2>
          <p className="mt-4 font-poppins text-white/60 text-base sm:text-lg">
            Professional Beauty Training Courses
          </p>

          <div className="mt-6 mx-auto h-[3px] w-24 rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37]" />
        </motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <motion.div
            className="order-2 lg:order-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >

            <motion.p
              className="font-poppins text-[#ccc] text-sm sm:text-base leading-relaxed mb-10"
              variants={fadeUp}
            >
              Aaina Beauty Studio Academy offers comprehensive, industry-led
              training programs designed to transform aspiring beauty
              professionals into confident experts. Our expert instructors
              bring years of real-world experience, providing practical
              training with premium products and the latest techniques.
              Upon completion, students are prepared to step into the beauty
              industry with the skills and confidence they need.
            </motion.p>

            <div className="space-y-4 mb-10">
              {courses.map((course) => {
                const Icon = course.icon;
                return (
                  <motion.div
                    key={course.title}
                    className="flex items-start gap-4 group"
                    variants={fadeUp}
                  >
                    <div
                      className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "rgba(183, 110, 121, 0.15)",
                        border: "1.5px solid #B76E79",
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: "#B76E79" }}
                      />
                    </div>
                    <div className="pt-0.5">
                      <h4 className="font-poppins font-semibold text-white text-sm sm:text-base">
                        {course.title}
                      </h4>
                      <p className="font-poppins text-[#999] text-xs sm:text-sm mt-0.5">
                        {course.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div variants={fadeUp}>
              <a
                href="https://wa.me/9779861575600?text=Hi!%20I'm%20interested%20in%20your%20beauty%20courses."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-9 py-3.5 rounded-xl font-montserrat font-semibold text-white text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, #B76E79 0%, #D4AF37 100%)",
                }}
              >
                Enroll Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>


          <motion.div
            className="order-1 lg:order-2 flex justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
          >
            <div className="relative">

              <div
                className="absolute -inset-3 rounded-2xl opacity-40"
                style={{
                  border: "2px solid",
                  borderImage:
                    "linear-gradient(135deg, #B76E79, #D4AF37) 1",
                }}
              />

              <div
                className="absolute -inset-1 rounded-2xl blur-xl opacity-20"
                style={{
                  background:
                    "linear-gradient(135deg, #B76E79, #D4AF37)",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80"
                alt="Beauty Academy — Professional training in makeup, hair styling, skincare and more"
                className="relative rounded-2xl shadow-xl w-full max-w-md object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
