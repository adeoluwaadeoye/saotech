"use client";

import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const stats = [
  {
    label: "Completed Projects",
    value: 120,
    description:
      "We believe construction is more than building structures. It’s about realizing visions and delivering excellence every time.",
  },
  {
    label: "Happy Clients",
    value: 85,
    description:
      "Client satisfaction drives everything we do — from concept to completion, we exceed expectations.",
  },
  {
    label: "Ongoing Sites",
    value: 18,
    description:
      "Our active projects reflect our commitment to consistent delivery, quality standards, and innovation.",
  },
  {
    label: "Years of Experience",
    value: 12,
    description:
      "Over a decade of experience has shaped our craft — building trust, systems, and future-ready spaces.",
  },
];

const CounterBase = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="py-20 px-4 md:px-10 lg:px-20 bg-sky-100">
      <div className="text-left max-w-5xl mx-auto mb-14">
        <p className="text-orange-500 font-semibold uppercase text-sm tracking-widest">
          Trusted by Numbers
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-black mt-2 mb-4">
          Our Impact in Figures
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          We build more than structures — we build lasting success. Here’s how we measure up.
        </p>
      </div>

      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:divide-x divide-gray-200 text-left max-w-6xl mx-auto"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.5 }}
            className="px-2 md:px-6"
          >
            <h3 className="text-4xl md:text-5xl font-extrabold text-black font-['Bebas Neue',sans-serif]">
              {inView && <CountUp end={stat.value} duration={2.5} />}+
            </h3>
            <p className="text-sm md:text-base text-gray-700 font-medium mt-2">
              {stat.label}
            </p>
            <p className="text-base md:text-sm text-gray-600 mt-3 leading-relaxed max-w-sm">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CounterBase;
