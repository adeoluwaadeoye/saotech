"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

const Testimonials = () => {
  const [scrollX, setScrollX] = useState(0);

  // Infinite watermark scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setScrollX((prev) => (prev >= 100 ? -100 : prev + 0.5));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-white py-24 px-6 md:px-20 lg:px-32 overflow-hidden">
      {/* Section heading */}
      <div className="relative z-10 text-center mb-16">
        <p className="text-orange-500 uppercase font-semibold tracking-wide text-sm">
          What Our Clients Say
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-['Bebas Neue',sans-serif]">
          Client Spotlight
        </h2>
        <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
      </div>

      {/* Scrolling watermark */}
      <motion.div
        style={{ x: `${scrollX}%` }}
        className="absolute top-6 left-0 w-full text-center pointer-events-none z-0 whitespace-nowrap"
      >
        <h1 className="text-[6rem] md:text-[10rem] sm:text-[6rem] font-extrabold text-gray-100 tracking-widest leading-none select-none">
          CLIENT STORY
        </h1>
      </motion.div>

      {/* Content Block */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-14">
        {/* Project Image */}
        <div className="w-full lg:w-1/2 rounded-lg overflow-hidden shadow-lg z-10">
          <Image
            src="/images/spotlight-project.jpg"
            alt="Featured Construction Project"
            width={800}
            height={600}
            className="w-full max-h-[400px] md:max-h-[500px] object-cover"
          />
        </div>

        {/* Testimonial + Client Info */}
        <div className="w-full lg:w-1/2 relative z-10">
          {/* Quote icon background */}
          <div className="absolute top-[-40px] left-[-20px] opacity-10 text-[8rem] text-orange-200 z-0 select-none">
            &ldquo;
          </div>

          <blockquote className="relative z-10 text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed italic">
            “Working with Saotech was a game changer. They transformed our vision into reality with
            precision, speed, and zero compromises. We’ll partner with them again in a heartbeat.”
          </blockquote>

          {/* Client Info */}
          <div className="mt-6 flex items-center gap-4 relative z-10">
            <Image
              src="/images/client-logo.jpg"
              alt="Client Company Logo"
              width={120}
              height={120}
              className="w-12 h-12 object-contain"
            />
            <div>
              <p className="text-lg font-semibold text-gray-900">Bola Ajayi</p>
              <p className="text-sm text-gray-600">Director, Urban Build Co.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
