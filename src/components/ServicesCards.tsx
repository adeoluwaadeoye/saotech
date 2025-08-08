"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Residential Construction",
    description:
      "We craft enduring homes with structural integrity and refined detail tailored to family living.",
    icon: "/images/feature-icon-1.svg",
    background: "/images/strength-pattern-1.jpg",
  },
  {
    title: "Commercial Construction",
    description:
      "From offices to retail, we build scalable, modern environments optimized for productivity.",
    icon: "/images/feature-icon-2.svg",
    background: "/images/strength-pattern-2.jpg",
  },
  {
    title: "Project Management",
    description:
      "Our experienced team ensures efficient timelines, budgeting, and quality control from start to finish.",
    icon: "/images/feature-icon-3.svg",
    background: "/images/strength-pattern-3.jpg",
  },
  {
    title: "Building Material Supply",
    description:
      "Access premium construction materials delivered reliably for all phases of your project.",
    icon: "/images/feature-icon-1.svg",
    background: "/images/strength-pattern-1.jpg",
  },
];

const ServiceCards = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-20 bg-white">
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-orange-500 text-sm font-semibold uppercase tracking-wide mb-2">
          Our Core Services
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Construction Expertise Built for Excellence
        </h2>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Explore our comprehensive offerings — from breaking ground to final finishes — designed to deliver durable structures, optimized workflows, and value-focused outcomes.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative group overflow-hidden shadow-md bg-white text-black flex flex-col justify-between h-full"
            style={{
              backgroundImage: `url(${card.background})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Animated Inner Frame */}
            <div className="absolute inset-4 z-10 pointer-events-none">
              <motion.span className="absolute top-0 left-0 h-[2px] w-10 bg-orange-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <motion.span className="absolute top-0 left-0 w-[2px] h-10 bg-orange-500 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 delay-100" />
              <motion.span className="absolute top-0 right-0 h-[2px] w-10 bg-orange-500 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200" />
              <motion.span className="absolute top-0 right-0 w-[2px] h-10 bg-orange-500 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 delay-300" />
              <motion.span className="absolute bottom-0 left-0 h-[2px] w-10 bg-orange-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-300" />
              <motion.span className="absolute bottom-0 left-0 w-[2px] h-10 bg-orange-500 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 delay-400" />
              <motion.span className="absolute bottom-0 right-0 h-[2px] w-10 bg-orange-500 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-500" />
              <motion.span className="absolute bottom-0 right-0 w-[2px] h-10 bg-orange-500 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 delay-600" />
            </div>

            {/* Card Content */}
            <div className="z-20 relative p-6 flex flex-col h-full">
              <Image
                src={card.icon}
                alt={`${card.title} icon`}
                width={70}
                height={70}
                className="mb-4"
              />
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-sm md:text-base text-black/90 leading-relaxed mt-auto">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServiceCards;
