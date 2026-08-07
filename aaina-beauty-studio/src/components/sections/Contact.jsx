import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";

const FacebookIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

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

/* ─── contact info data ─── */
const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+977 9861575600",
    href: "tel:+9779861575600",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+977 9861575600",
    href: "https://wa.me/9779861575600",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: "facebook.com/aainabeautystudio",
    href: "https://www.facebook.com/aainabeautystudio",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "instagram.com/aainabeautystudio9",
    href: "https://www.instagram.com/aainabeautystudio9/",
  },
  {
    icon: Mail,
    label: "Email",
    value: "nita.kn11@gmail.com",
    href: "mailto:nita.kn11@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "New Baneshwor, beside Sassylassy, Kathmandu, Nepal 44600",
    href: "https://www.bing.com/maps/default.aspx?v=2&pc=FACEBK&mid=8100&where1=New%20baneshwor%2Cbeside%20Sassylassy%2C%20Kathmandu%2C%20Nepal%2C%2044600&FORM=FBKPL1&mkt=en-US",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Monday – Sunday, 9:00 AM – 7:00 PM",
    href: null,
  },
];

/* ─── Contact Info Card ─── */
function ContactInfoCard({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="flex-shrink-0 w-12 h-12 rounded-full bg-[#B76E79]/10 flex items-center justify-center">
        <Icon size={20} className="text-[#B76E79]" />
      </span>
      <div className="min-w-0">
        <p className="font-poppins text-xs uppercase tracking-wider text-[#B76E79] font-semibold mb-0.5">
          {label}
        </p>
        <p className="font-poppins text-[#222222] text-sm font-medium leading-snug">
          {value}
        </p>
      </div>
    </>
  );

  return (
    <motion.div
      className="bg-white rounded-xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow duration-300"
      variants={fadeUp}
    >
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="flex items-center gap-4 w-full hover:opacity-80 transition-opacity"
        >
          {content}
        </a>
      ) : (
        <div className="flex items-center gap-4 w-full">{content}</div>
      )}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CONTACT SECTION
   ══════════════════════════════════════════════════════════════════ */
export default function Contact() {
  return (
    <section id="contact" className="bg-[#FFF8F2] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222222]">
            Get In Touch
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37]" />
          <p className="mt-4 font-poppins text-[#666666] text-base max-w-xl mx-auto leading-relaxed">
            We&apos;d love to hear from you. Visit us or reach out through any
            of these channels.
          </p>
        </motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          <motion.div
            className="space-y-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >

            <div className="space-y-3">
              {contactInfo.map((item) => (
                <ContactInfoCard key={item.label} {...item} />
              ))}
            </div>


            <motion.div
              className="flex flex-wrap gap-3 pt-4"
              variants={fadeUp}
            >
              <a
                href="tel:+9779861575600"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#B76E79] to-[#d4919a] text-white font-poppins text-sm font-medium px-7 py-3.5 rounded-xl hover:shadow-lg hover:shadow-[#B76E79]/25 transition-all duration-300"
              >
                <Phone size={16} />
                Call Now
              </a>

              <a
                href="https://wa.me/9779861575600"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 text-white font-poppins text-sm font-medium px-7 py-3.5 rounded-xl hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>

              <a
                href="mailto:nita.kn11@gmail.com"
                className="inline-flex items-center gap-2 border-2 border-[#B76E79] text-[#B76E79] font-poppins text-sm font-medium px-7 py-3.5 rounded-xl hover:bg-[#B76E79] hover:text-white transition-all duration-300"
              >
                <Mail size={16} />
                Email
              </a>
            </motion.div>
          </motion.div>


          <motion.div
            className="space-y-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#F8D7DA]/40">
              <iframe
                title="Aaina Beauty Studio Location"
                src="https://www.bing.com/maps/embed?h=400&w=800&cp=27.7172~85.3240&lvl=16&typ=d&sty=r&src=SHELL&form=BMEMJS"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>

            <a
              href="https://www.bing.com/maps/default.aspx?v=2&pc=FACEBK&mid=8100&where1=New%20baneshwor%2Cbeside%20Sassylassy%2C%20Kathmandu%2C%20Nepal%2C%2044600&FORM=FBKPL1&mkt=en-US"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-poppins text-sm font-medium text-[#B76E79] hover:text-[#d4919a] transition-colors duration-300"
            >
              <ExternalLink size={16} />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
