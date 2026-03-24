"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}

function StatItem({ value, suffix, label, delay }: StatItemProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      delay,
      onUpdate(latest) {
        setDisplayValue(Math.floor(latest));
      },
    });

    return () => controls.stop();
  }, [value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
        {displayValue.toLocaleString()}
        {suffix}
      </div>
      <div className="text-gray-600 dark:text-gray-400 text-lg">{label}</div>
    </motion.div>
  );
}

const stats = [
  { value: 50000, suffix: "+", label: "Farmers Empowered" },
  { value: 95, suffix: "%", label: "Accuracy Rate" },
  { value: 24, suffix: "/7", label: "AI Support" },
  { value: 100, suffix: "+", label: "Crop Varieties" },
];

export function Stats() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700" />
      <div className="absolute inset-0 bg-hero-pattern opacity-10" />

      {/* Floating shapes */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Trusted by Farmers Nationwide
          </h2>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Join the agricultural revolution. Our platform is making a real
            difference in farmers&apos; lives across the country.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="card-glass p-6 bg-white/10 border-white/20"
            >
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={index * 0.2}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
