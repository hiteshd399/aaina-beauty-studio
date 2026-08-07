import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80", category: "Salon Interior", alt: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80", category: "Bridal Makeup", alt: "Bridal Makeup" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80", category: "Hair Styling", alt: "Hair Styling" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80", category: "Facials", alt: "Facials" },
  { src: "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?w=600&q=80", category: "Mehendi", alt: "Mehendi Design" },
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80", category: "Nail Art", alt: "Nail Art" },
  { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80", category: "Beauty Academy", alt: "Beauty Academy Training" },
  { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80", category: "Bridal Makeup", alt: "Bridal Makeup" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80", category: "Hair Styling", alt: "Hair Styling" },
  { src: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80", category: "Facials", alt: "Skincare Treatment" },
  { src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80", category: "Salon Interior", alt: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80", category: "Hair Treatment", alt: "Hair Treatment" },
];

const heightClasses = ["h-72", "h-56", "h-64", "h-72", "h-64", "h-56", "h-72", "h-56", "h-64", "h-72", "h-56", "h-64"];

galleryImages.forEach((img, i) => {
  img.height = heightClasses[i];
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  return (
    <section id="gallery" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center lg:mb-20"
        >
          <h2
            className="font-['Playfair_Display'] text-3xl font-bold text-[#222222] sm:text-4xl lg:text-5xl"
          >
            Our Gallery
          </h2>

          
          <div className="mx-auto mt-4 h-1 w-24 overflow-hidden rounded-full bg-gradient-to-r from-[#B76E79] via-[#D4AF37] to-[#B76E79]" />

          <p className="mt-4 text-base text-[#666666] sm:text-lg">
            A glimpse into our world of beauty and elegance
          </p>
        </motion.div>

        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="mb-5 break-inside-avoid"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="group relative cursor-pointer overflow-hidden rounded-xl"
                onClick={() => openLightbox(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`${image.height} w-full object-cover transition-transform duration-500 group-hover:scale-110`}
                />

                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute bottom-0 left-0 w-full p-4">
                    <span
                      className="inline-block rounded-full px-3 py-1 text-xs font-medium tracking-wide"
                      style={{
                        backgroundColor: "rgba(183, 110, 121, 0.85)",
                        color: "#FFF8F2",
                      }}
                    >
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            
            <div className="absolute inset-0 bg-black/90" />

            
            <motion.div
              className="relative z-10 max-h-[85vh] w-full max-w-4xl"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              
              <button
                onClick={closeLightbox}
                className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-[#B76E79] sm:-right-4 sm:-top-4 sm:h-12 sm:w-12"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={selectedImage.src.replace("w=600", "w=1200")}
                  alt={selectedImage.alt}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>

              
              <div className="mt-4 text-center">
                <span
                  className="inline-block rounded-full px-5 py-1.5 text-sm font-medium tracking-wide"
                  style={{
                    backgroundColor: "rgba(183, 110, 121, 0.9)",
                    color: "#FFF8F2",
                  }}
                >
                  {selectedImage.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
