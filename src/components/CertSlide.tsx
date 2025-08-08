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

const certifications = [
  {
    id: 1,
    title: "Certificate of Incorporation",
    description:
      "Registered under Nigerian Corporate Affairs Commission (CAC) for verified legal operation.",
    image: "/certs/cac.jpg",
    link: "/about#certifications",
  },
  {
    id: 2,
    title: "COREN Registration",
    description:
      "Licensed by COREN to provide certified engineering and construction services in Nigeria.",
    image: "/certs/coren.jpg",
    link: "/about#certifications",
  },
  {
    id: 3,
    title: "Compliance Certifications",
    description:
      "Fully compliant with industry regulations and safety standards for construction firms.",
    image: "/certs/iso.jpg",
    link: "/about#certifications",
  },
  {
    id: 4,
    title: "Standard Registration",
    description:
      "Fully compliant with industry regulations and safety standards for construction firms.",
    image: "/certs/iso.jpg",
    link: "/about#certifications",
  },
];

export default function CertificationPreview() {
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
          CERTIFICATIONS
        </motion.span>

        <h2 className="text-center text-gray-900 font-bold leading-tight w-full text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="block">Accredited &</span>
          <span className="block">Certified for Excellence</span>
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
          640: { slidesPerView: 1 },
          768: { slidesPerView: 1.3 },
          1024: { slidesPerView: 2.2 },
          1280: { slidesPerView: 2.7 }, // xl: 4.5 slides
          1536: { slidesPerView: 3 },
        }}
        className="relative"
      >
        {certifications.map((cert, index) => (
          <SwiperSlide key={cert.id}>
            <div className="group relative overflow-hidden shadow-lg w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-lg">
              {/* Image */}
              <Link href={cert.link} className="absolute inset-0 z-0">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover"
                />
              </Link>

              {/* Hover Content */}
              <div className="absolute bottom-6 right-6 flex flex-col items-end space-y-3 translate-y-10 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-20">
                {/* Paragraph */}
                <div className="bg-white text-black text-sm sm:text-base px-4 py-2 ml-4 shadow-md max-w-xs text-right border-r-4 border-orange-500">
                  {cert.description}
                </div>

                {/* Button */}
                <Link
                  href={cert.link}
                  className="bg-white text-black px-6 py-2 text-sm font-semibold shadow hover:bg-orange-500 hover:text-white transition-all duration-300"
                >
                  View Certificate
                </Link>
              </div>
            </div>

            {/* Title */}
            <div className="mt-4 ml-0 text-lg sm:text-xl font-semibold text-gray-900 text-left whitespace-nowrap">
              {index + 1}. {cert.title}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="flex justify-center gap-4 mt-10">
        <button className="custom-prev bg-black text-white font-bold px-10 py-6 shadow hover:bg-orange-500 hover:text-white transition-all">
          ←
        </button>
        <button className="custom-next bg-black text-white font-bold px-10 py-6 shadow hover:bg-orange-500 hover:text-white transition-all">
          →
        </button>
      </div>
    </section>
  );
}
