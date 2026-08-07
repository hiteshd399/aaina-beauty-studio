import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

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
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

/* ─── FAQ data ─── */
const faqs = [
  {
    q: "Do I need an appointment?",
    a: "While walk-ins are welcome, we highly recommend booking an appointment in advance to ensure you get your preferred time slot and stylist. You can easily book through WhatsApp, phone call, or by visiting our studio.",
  },
  {
    q: "What products do you use?",
    a: "We exclusively use premium international beauty brands known for their quality and safety. Our product range includes brands like MAC, Bobbi Brown, Kérastase, and other luxury labels that are gentle on skin and deliver exceptional results.",
  },
  {
    q: "Do you provide bridal packages?",
    a: "Yes! We offer comprehensive bridal packages that include pre-wedding skincare, trial sessions, bridal makeup, hairstyling, mehendi, and day-of touch-up services. Our packages are customizable to suit your specific needs and budget.",
  },
  {
    q: "Do you offer beauty courses?",
    a: "Absolutely! Aaina Beauty Academy offers professional training courses in makeup artistry, hair styling, skincare, nail art, and complete beautician training. Courses are designed to build practical skills and industry readiness.",
  },
  {
    q: "Do you provide home service?",
    a: "Yes, we offer home services for bridal makeup, party makeup, and mehendi for special occasions. Please book at least 2-3 days in advance for home service arrangements. Additional travel charges may apply depending on location.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept cash, bank transfers (eSewa, Khalti), and all major credit/debit cards. For advance bookings, a confirmation deposit via bank transfer or digital wallet is appreciated.",
  },
];

/* ─── Single FAQ Item ─── */
function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      className="border-b border-[#F8D7DA]/30"
      variants={fadeUp}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex justify-between items-center w-full py-5 text-left bg-transparent border-none outline-none cursor-pointer"
      >
        <span className="font-poppins text-lg font-medium text-[#222222] pr-6">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-[#B76E79]" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={`answer-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="font-poppins text-[#666666] text-base leading-relaxed pb-5">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   FAQ SECTION
   ══════════════════════════════════════════════════════════════════ */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222222]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37]" />
        </motion.div>


        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
