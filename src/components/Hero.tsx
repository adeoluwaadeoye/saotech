"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "/images/hero-bg-1.jpg",
    heading: "EXPERT BUILDING SOLUTIONS",
    subheading: "DELIVERING QUALITY STRUCTURES",
    text: "We handle projects of any scale — from homes to corporate offices — with efficiency and professionalism.",
  },
  {
    image: "/images/hero-bg-2.jpg",
    heading: "ENGINEERING YOUR VISION",
    subheading: "PRECISE. RELIABLE. BUILT TO LAST.",
    text: "From design to delivery, we bring your ideas to life with cutting-edge methods and solid craftsmanship.",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Autoplay]}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        autoplay={{ delay: 7000 }}
        loop
        className="h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-[90vh] w-full">
              {/* Background */}
              <Image
                src={slide.image}
                alt="Hero background"
                fill
                className="object-cover"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/10 to-transparent z-0" />

              {/* Content */}
              <div className="absolute inset-0 px-6 sm:px-10 lg:px-20 flex flex-col justify-center z-10">
                <div className="max-w-2xl space-y-6 text-white">
                  <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-tight text-orange-500">
                    <span className="block">{slide.heading.split(" ")[0]}</span>
                    <span className="block text-3xl sm:text-5xl lg:text-6xl font-semibold">
                      {slide.heading.split(" ").slice(1).join(" ")}
                    </span>
                  </h1>

                  {/* Subheading Animation */}
                  <AnimatePresence mode="wait">
                    {activeIndex === i && (
                      <motion.h2
                        key={slide.subheading}
                        initial={{ y: 60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -60, opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="text-2xl sm:text-3xl lg:text-4xl font-medium uppercase text-black tracking-wide"
                      >
                        {slide.subheading}
                      </motion.h2>
                    )}
                  </AnimatePresence>

                  <p className="mt-4 text-base sm:text-lg lg:text-xl text-black">
                    {slide.text}
                  </p>

                  <div className="flex gap-4 mt-4">
                    <Link
                      href="/contact"
                      className="bg-orange-500 hover:bg-orange-700 text-white px-5 py-4 font-medium transition text-sm w-40 text-center"
                    >
                      Hire Me
                    </Link>
                    <Link
                      href="/projects"
                      className="border border-white text-white hover:bg-white hover:text-black py-4 font-medium transition text-sm w-40 text-center"
                    >
                      View Projects
                    </Link>
                  </div>

                  {/* Hero Nav Controls */}
                  <div className="flex gap-4 mt-6 z-30">
                    <button className="custom-prev w-16 h-16 flex items-center justify-center bg-white text-black shadow-lg hover:bg-gray-200 transition">
                      <ChevronLeft size={32} />
                    </button>
                    <button className="custom-next w-16 h-16 flex items-center justify-center bg-white text-black shadow-lg hover:bg-gray-200 transition">
                      <ChevronRight size={32} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Social Panel */}
      <div className="hidden lg:flex flex-col items-center absolute right-0 top-1/2 -translate-y-1/2 z-50">
        <div className="bg-white/90 backdrop-blur-md w-20 py-6 rounded-l-lg shadow-md flex flex-col justify-center divide-y divide-gray-300">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 flex justify-center hover:text-blue-600 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12Z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 flex justify-center hover:text-pink-500 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.3 2.3.5.6.3 1.1.7 1.6 1.2.5.5.9 1 1.2 1.6.2.4.4 1.1.5 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.9-.5 2.3a4.6 4.6 0 0 1-2.8 2.8c-.4.2-1.1.4-2.3.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.3-2.3-.5a4.6 4.6 0 0 1-2.8-2.8c-.2-.4-.4-1.1-.5-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.9.5-2.3a4.6 4.6 0 0 1 2.8-2.8c.4-.2 1.1-.4 2.3-.5C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1 .1-1.5.2-1.8.3a2.9 2.9 0 0 0-1.7 1.7c-.1.3-.2.8-.3 1.8 0 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1 .2 1.5.3 1.8a2.9 2.9 0 0 0 1.7 1.7c.3.1.8.2 1.8.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1-.1 1.5-.2 1.8-.3a2.9 2.9 0 0 0 1.7-1.7c.1-.3.2-.8.3-1.8.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1-.2-1.5-.3-1.8a2.9 2.9 0 0 0-1.7-1.7c-.3-.1-.8-.2-1.8-.3-1.2-.1-1.6-.1-4.7-.1Zm0 3.6a5.4 5.4 0 1 1 0 10.8 5.4 5.4 0 0 1 0-10.8Zm0 1.8a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Zm5.6-2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
            </svg>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/2348012345678"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 flex justify-center hover:text-green-600 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.04 2C6.49 2 2 6.27 2 11.65c0 2.03.8 3.9 2.1 5.35L2 22l5.2-1.65c1.42.45 2.95.7 4.54.7 5.55 0 10.04-4.27 10.04-9.65S17.6 2 12.04 2Zm0 17.63c-1.4 0-2.75-.27-4.04-.8l-.28-.12-3.1.98 1-2.9-.18-.3c-1-1.27-1.53-2.8-1.53-4.34 0-4.35 3.72-7.9 8.14-7.9s8.14 3.54 8.14 7.9-3.7 7.9-8.15 7.9Zm4.5-5.83c-.25-.12-1.47-.73-1.7-.82-.23-.1-.4-.12-.57.13-.17.24-.65.82-.8 1-.15.17-.3.2-.55.07-.25-.12-1.05-.39-2-1.24-.74-.66-1.23-1.47-1.37-1.72-.14-.24 0-.37.1-.49.1-.1.23-.27.34-.4.1-.14.14-.23.22-.4.07-.17.04-.3-.01-.42-.06-.12-.57-1.37-.78-1.88-.2-.48-.4-.4-.56-.4h-.48c-.17 0-.42.06-.64.3s-.84.82-.84 2c0 1.17.86 2.3.98 2.47.12.17 1.7 2.6 4.13 3.65 2.43 1.04 2.43.7 2.87.67.45-.03 1.47-.6 1.68-1.2.22-.6.22-1.13.15-1.2-.07-.06-.23-.1-.48-.23Z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
