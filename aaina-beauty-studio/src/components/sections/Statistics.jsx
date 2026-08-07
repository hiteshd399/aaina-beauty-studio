import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, Heart, Award } from "lucide-react";

const colors = {
  roseGold: "#B76E79",
  champagneGold: "#D4AF37",
  darkText: "#222222",
  lightText: "#666666",
  softPink: "#F8D7DA",
  cream: "#FFF8F2",
};

const gradientBg = "linear-gradient(135deg, " + colors.roseGold + ", " + colors.champagneGold + ")";

const stats = [
  {
    icon: Star,
    value: 20,
    suffix: "+",
    label: "Happy Reviews",
  },
  {
    icon: Users,
    value: 1000,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    icon: Heart,
    value: 500,
    suffix: "+",
    label: "Bridal Makeovers",
  },
  {
    icon: Award,
    value: 5,
    suffix: "+",
    label: "Years Experience",
  },
];

function AnimatedCounter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(update);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function StatCard({ icon: Icon, value, suffix, label, index }) {
  return (
    <motion.div
      className="flex flex-col items-center text-center px-4 py-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(4px)",
        }}
      >
        <Icon size={26} className="text-white" strokeWidth={1.8} />
      </div>

      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">
        <AnimatedCounter target={value} suffix={suffix} />
      </p>

      <p className="text-sm sm:text-base text-white/80 font-medium tracking-wide uppercase">
        {label}
      </p>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section
      className="py-16 lg:py-20 relative overflow-hidden"
      style={{
        background: gradientBg,
      }}
    >
      
      <div
        className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{ backgroundColor: "white" }}
      />
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ backgroundColor: "white" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ backgroundColor: "white" }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
