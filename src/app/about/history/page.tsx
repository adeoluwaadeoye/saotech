"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Breadcrumb from "@/components/Breadcrumb"; // Assumes it supports background image

// Timeline data
const timelineData = [
  {
    year: "2010",
    content:
      "In 2010, we laid our first brick and committed to a legacy of craftsmanship.",
    image: "/images/2010.jpg",
  },
  {
    year: "2015",
    content:
      "By 2015, we expanded our footprint and delivered iconic commercial projects.",
    image: "/images/2015.jpg",
  },
  {
    year: "2020",
    content:
      "2020 marked a shift to sustainable, client-centric construction models.",
    image: "/images/2020.jpg",
  },
  {
    year: "2025",
    content:
      "Now, we lead innovation with smart buildings and green architecture.",
    image: "/images/2025.jpg",
  },
];

export default function AboutMePage() {
  const [selectedYear, setSelectedYear] = useState("2010");
  const currentData = timelineData.find((t) => t.year === selectedYear);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div className="w-full">
      {/* Breadcrumb with background image */}
      <Breadcrumb
        title="OUR HISTORY"
        backgroundImage="/images/breadcrumb.jpg" // Make sure this image exists in public/images
        path={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "History", href: "/about/history" },
        ]}
      />

      {/* Timeline Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-2">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Building Excellence Since 2010
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            Construction is more than erecting structures — it&apos;s about
            shaping environments that inspire, function, and endure. We deliver
            spaces that elevate lifestyles, with a team driven by expertise and
            a relentless passion for perfection.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            Every project is a commitment to quality, detail, and the people we
            serve. That&apos;s the foundation of everything we build.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            From concept to completion, we collaborate closely with clients,
            architects, and engineers to ensure every line drawn and every brick
            laid contributes to a greater purpose. Whether residential,
            commercial, or infrastructural, each structure we create is a
            statement of our dedication to lasting value and design excellence.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            We don’t just build buildings — we build trust, partnerships, and
            the future. Our legacy is not just in concrete and steel, but in the
            lives touched and communities transformed.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4 flex-wrap">
            {timelineData.map((item) => (
              <button
                key={item.year}
                onClick={() => setSelectedYear(item.year)}
                className={`px-4 py-2 text-sm font-semibold border-2 transition-all duration-300 ${
                  selectedYear === item.year
                    ? "bg-orange-500 text-white border-orange-500"
                    : "text-gray-600 border-gray-300 hover:border-orange-400 hover:text-orange-500"
                }`}
              >
                {item.year}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="p-6 border-l-4 border-orange-500 bg-gray-50 text-gray-800 shadow-sm">
              <p className="text-lg leading-relaxed">{currentData?.content}</p>
            </div>

            {currentData?.image && (
              <div className="overflow-hidden shadow-md hover:scale-[1.02] transition-transform duration-300">
                <Image
                  src={currentData.image}
                  alt={`Timeline image for ${selectedYear}`}
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={ref}
        className="relative bg-gray-100 py-16 px-6 sm:px-10 lg:px-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-stretch gap-12">
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[40%] relative h-[400px] sm:h-[500px] lg:h-[550px]"
          >
            <Image
              src="/images/about-image.jpg"
              alt="Construction Team"
              fill
              className="object-cover shadow-lg"
              priority
            />
          </motion.div>

          <div className="w-full lg:w-[60%] h-[550px] flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="relative h-[6rem] sm:h-[7rem] md:h-[8rem] lg:h-[9rem] overflow-hidden">
                <motion.span
                  className="absolute top-1/2 -translate-y-1/2 left-[-60%] whitespace-nowrap text-[5rem] sm:text-[6rem] md:text-[7rem] lg:text-[8rem] font-black text-gray-300/20 pointer-events-none"
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  aria-hidden="true"
                >
                  ABOUT
                </motion.span>
                <h2 className="relative z-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  CRAFTING A LEGACY OF EXCELLENCE
                </h2>
              </div>

              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                At Saotech, we don&apos;t just construct buildings — we craft
                environments that stand the test of time. Since day one, our
                mission has been clear: to raise the bar in construction through
                innovation, precision, and client-first delivery. From concept
                to completion, we approach every project as a lasting
                partnership rooted in trust and quality.
              </p>
            </div>

            <ol className="list-decimal pl-5 divide-y divide-gray-300 text-base sm:text-lg md:text-xl text-gray-900 font-semibold space-y-2">
              <li className="py-2">Uncompromising Craftsmanship</li>
              <li className="py-2">Client-Centered Collaboration</li>
              <li className="py-2">Innovation with Purpose</li>
            </ol>

            <div>
              <div className="relative group w-fit overflow-hidden">
                <Link
                  href="/contact"
                  className="relative inline-block px-10 py-4 md:px-12 md:py-5 bg-orange-500 text-white font-medium z-10 transition-colors duration-300"
                >
                  Start Project
                  <span className="absolute inset-0 bg-black z-[-1] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
