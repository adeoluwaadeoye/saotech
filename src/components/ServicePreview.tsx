"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css";
import "swiper/css/navigation";

const services = [
  {
    id: 1,
    title: "RESIDENTIAL CONSTRUCTION",
    description:
      "We build homes with a focus on quality, safety, and your lifestyle needs.",
    image: "/images/service-img01.jpg",
    link: "/services/residential",
  },
  {
    id: 2,
    title: "COMMERCIAL CONSTRUCTION",
    description:
      "From offices to retail, we create high-performing commercial spaces.",
    image: "/images/service-img02.jpg",
    link: "/services/commercial",
  },
  {
    id: 3,
    title: "PROJECT MANAGEMENT",
    description: "Our experts guide your project from planning to completion.",
    image: "/images/service-img03.jpg",
    link: "/services/management",
  },
  {
    id: 4,
    title: "RENOVATION & REMODELLING",
    description:
      "We breathe new life into spaces with smart design and top-tier finishes.",
    image: "/images/service-img04.jpg",
    link: "/services/renovation",
  },
];

export default function ServicePreview() {
  const swiperRef = useRef<SwiperCore | null>(null);

  return (
    <section className="relative bg-white py-20 px-6 sm:px-10 lg:px-20 overflow-hidden">
      {/* Watermark + Heading */}
      <div className="relative mb-16">
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 left-[-60%] whitespace-nowrap text-[5rem] sm:text-[6rem] md:text-[7rem] lg:text-[8rem] font-black text-gray-300/20 pointer-events-none"
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          SERVICES
        </motion.span>

        <h2 className="text-center text-gray-900 font-bold leading-tight w-full text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="block">Construction Services</span>
          <span className="block">Tailored to Build Your Success</span>
        </h2>
      </div>

      {/* Slider */}
      <Swiper
        spaceBetween={24}
        slidesPerView={1.2}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        modules={[Navigation]}
        breakpoints={{
          640: { slidesPerView: 1.2 },
          768: { slidesPerView: 1.5 },
          1024: { slidesPerView: 2.8 },
        }}
        className="relative"
      >
        {services.map((service, index) => (
          <SwiperSlide key={service.id}>
            <div className="group relative overflow-hidden shadow-lg w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-md">
              {/* Background Image */}
              <Link href={service.link} className="absolute inset-0 z-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              {/* Content - visible on mobile, animated on hover for desktop */}
              <div className="absolute bottom-6 right-6 flex flex-col items-end space-y-3 transition-all duration-300 z-20 
                translate-y-0 opacity-100 md:translate-y-10 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                <div className="bg-white text-black text-sm sm:text-base px-4 py-2 ml-4 shadow-md max-w-xs text-right border-r-4 border-orange-500">
                  {service.description}
                </div>

                <Link
                  href={service.link}
                  className="bg-white text-black px-6 py-2 text-sm font-semibold shadow 
                  hover:bg-orange-500 hover:text-white transition-all duration-300"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Title */}
            <div className="mt-4 ml-0 text-lg sm:text-xl font-semibold text-gray-900 text-left whitespace-nowrap">
              {index + 1}. {service.title}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Nav Buttons */}
      <div className="flex justify-center gap-4 mt-10">
        <button className="custom-prev bg-black text-white font-bold px-6 py-3 shadow hover:bg-orange-500 transition-all">
          ←
        </button>
        <button className="custom-next bg-black text-white font-bold px-6 py-3 shadow hover:bg-orange-500 transition-all">
          →
        </button>
      </div>
    </section>
  );
}
