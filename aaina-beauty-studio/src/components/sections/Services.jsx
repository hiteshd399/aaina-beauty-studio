import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  Camera,
  Wind,
  Scissors,
  Droplets,
  Waves,
  Flower2,
  Sun,
  Zap,
  Eye,
  Pencil,
  PenTool,
  Cherry,
  Palette,
  Palmtree,
  Hand,
  Gem,
  AlignJustify,
  Plus,
  Star,
} from "lucide-react";

const services = [
  {
    title: "Bridal Makeup",
    icon: Heart,
    desc: "Stunning bridal looks for your special day",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80",
  },
  {
    title: "Party Makeup",
    icon: Sparkles,
    desc: "Glamorous looks for every celebration",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
  },
  {
    title: "HD Makeup",
    icon: Camera,
    desc: "High-definition flawless makeup",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
  },
  {
    title: "Airbrush Makeup",
    icon: Wind,
    desc: "Seamless airbrush technique for perfection",
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80",
  },
  {
    title: "Hair Styling",
    icon: Scissors,
    desc: "Trendy cuts and elegant styling",
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
  },
  {
    title: "Hair Treatment",
    icon: Droplets,
    desc: "Deep conditioning and repair treatments",
    img: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&q=80",
  },
  {
    title: "Hair Spa",
    icon: Waves,
    desc: "Relaxing spa treatments for healthy hair",
    img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80",
  },
  {
    title: "Facial Treatments",
    icon: Flower2,
    desc: "Rejuvenating facials for glowing skin",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80",
  },
  {
    title: "Skin Care",
    icon: Sun,
    desc: "Comprehensive skincare solutions",
    img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80",
  },
  {
    title: "Waxing",
    icon: Zap,
    desc: "Smooth and gentle waxing services",
    img: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=80",
  },
  {
    title: "Eyelash Extensions",
    icon: Eye,
    desc: "Beautiful lash extensions for dramatic eyes",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80",
  },
  {
    title: "Microblading",
    icon: PenTool,
    desc: "Natural-looking eyebrow microblading",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80",
  },
  {
    title: "Permanent Makeup",
    icon: Palette,
    desc: "Long-lasting semi-permanent makeup",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80",
  },
  {
    title: "Mehendi",
    icon: Palmtree,
    desc: "Intricate henna designs for occasions",
    img: "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?w=400&q=80",
  },
  {
    title: "Manicure",
    icon: Hand,
    desc: "Beautiful nail care and grooming",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80",
  },
  {
    title: "Pedicure",
    icon: Star,
    desc: "Relaxing foot care treatments",
    img: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=80",
  },
  {
    title: "Nail Art",
    icon: Gem,
    desc: "Creative and artistic nail designs",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80",
  },
  {
    title: "Hair Coloring",
    icon: Palette,
    desc: "Vibrant hair coloring and highlights",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
  },
  {
    title: "Hair Straightening",
    icon: AlignJustify,
    desc: "Silky smooth permanent straightening",
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
  },
  {
    title: "Keratin Treatment",
    icon: Droplets,
    desc: "Professional keratin smoothing treatment",
    img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#FFF8F2" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="font-bold text-3xl sm:text-4xl lg:text-5xl"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#222222",
            }}
          >
            Our Services
          </h2>
          <div className="mt-4 flex justify-center">
            <div
              className="w-24 h-1 rounded-full"
              style={{
                background: "linear-gradient(to right, #B76E79, #D4AF37)",
              }}
            />
          </div>
          <p
            className="mt-4 text-base sm:text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: "Poppins, sans-serif",
              color: "#666666",
            }}
          >
            Discover our comprehensive range of premium beauty services
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="rounded-xl overflow-hidden bg-white shadow-md group cursor-pointer"
                style={{
                  transition: "box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px -8px rgba(183, 110, 121, 0.35), 0 10px 20px -6px rgba(212, 175, 55, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)";
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(34,34,34,0.5) 0%, transparent 60%)",
                    }}
                  />
                  <div
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full shadow-lg"
                    style={{
                      backgroundColor: "#B76E79",
                      boxShadow: "0 4px 14px rgba(183, 110, 121, 0.5)",
                    }}
                  >
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="p-5 text-center">
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      color: "#222222",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      color: "#666666",
                    }}
                  >
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}

          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -8,
              transition: { duration: 0.3, ease: "easeOut" },
            }}
            className="rounded-xl overflow-hidden shadow-md cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #B76E79 0%, #D4AF37 50%, #d4919a 100%)",
              transition: "box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 20px 40px -8px rgba(183, 110, 121, 0.45), 0 10px 20px -6px rgba(212, 175, 55, 0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)";
            }}
          >
            <div className="flex flex-col items-center justify-center h-full min-h-[340px] p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5">
                <Plus className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                And Many More
              </h3>
              <p
                className="text-white/85 text-sm max-w-[200px]"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Explore our full range of premium beauty treatments
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
