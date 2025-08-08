"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function AboutPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="relative bg-gray-100 py-16 px-6 sm:px-10 lg:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-stretch gap-12">

        {/* Left Image */}
        <motion.div
          initial={{ x: "-100%", opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-[40%] relative h-[400px] sm:h-[500px] lg:h-[550px]"
        >
          <Image
            src="/images/about-preview.jpg"
            alt="Construction Team"
            fill
            className="object-cover shadow-lg"
            priority
          />
        </motion.div>

        {/* Right Text Content */}
        <div className="w-full lg:w-[60%] h-[550px] flex flex-col justify-between space-y-6">
          {/* Top Section: Heading + Paragraph */}
          <div className="space-y-6">
            {/* Watermark + Heading */}
            <div className="relative h-[6rem] sm:h-[7rem] md:h-[8rem] lg:h-[9rem] overflow-hidden">
              <motion.span
                className="absolute top-1/2 -translate-y-1/2 left-[-60%] whitespace-nowrap text-[5rem] sm:text-[6rem] md:text-[7rem] lg:text-[8rem] font-black text-gray-300/20 pointer-events-none"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                aria-hidden="true"
              >
                ABOUT US
              </motion.span>
              <h2 className="relative z-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                ENRICHING LIVES WITH CONSTRUCTION
              </h2>
            </div>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Construction isn’t just about structures—it’s about shaping
              environments that elevate everyday life. Our dedicated
              professionals combine deep expertise with a passion for creating
              functional, inspiring spaces.
            </p>
          </div>

          {/* Middle Section: List */}
          <ol className="list-decimal pl-5 divide-y divide-gray-300 text-base sm:text-lg md:text-xl text-gray-900 font-semibold space-y-2">
            <li className="py-2">Resistant Construction</li>
            <li className="py-2">Commercial Construction</li>
            <li className="py-2">Infrastructure Development</li>
          </ol>

          {/* Bottom Section: Button */}
          <div>
            <div className="relative group w-fit overflow-hidden">
              <Link
                href="/about"
                className="relative inline-block px-10 py-4 md:px-12 md:py-5 bg-orange-500 text-white font-medium z-10 transition-colors duration-300"
              >
                View More
                <span className="absolute inset-0 bg-black z-[-1] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
