"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Breadcrumb from "@/components/Breadcrumb";
import CounterBase from "@/components/CounterBase";
import { Eye } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Residential Construction",
    image: "/services/service-1.jpg",
    description:
      "Custom homes, apartments, and high-end residential builds tailored to your vision.",
    href: "/services/residential",
  },
  {
    id: 2,
    title: "Commercial Construction",
    image: "/services/service-2.jpg",
    description:
      "From office complexes to retail centers, we deliver modern commercial spaces.",
    href: "/services/commercial",
  },
  {
    id: 3,
    title: "Project Management",
    image: "/services/service-3.jpg",
    description:
      "Comprehensive oversight from planning through delivery, ensuring quality and timeliness.",
    href: "/services/project-management",
  },
  {
    id: 4,
    title: "Renovation & Remodeling",
    image: "/services/service-4.jpg",
    description:
      "Upgrades, extensions, and full remodels to breathe new life into your spaces.",
    href: "/services/renovation",
  },
  {
    id: 5,
    title: "Building Material Supplies",
    image: "/services/service-5.jpg",
    description:
      "Sourcing and supplying quality materials for every stage of construction.",
    href: "/services/materials",
  },
];

export default function ServicePage() {
  return (
    <section className="text-black">
      {/* Breadcrumb */}
      <Breadcrumb
        title="Our Services"
        backgroundImage="/images/breadcrumb.jpg"
        path={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      {/* 3x2 Grid */}
      <div className="grid gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {/* Heading Card */}
        <div className="relative h-64 p-6 overflow-hidden flex items-center bg-white shadow-lg">
          {/* Watermark Animation */}
          <motion.span
            className="absolute top-1/2 -translate-y-1/2 left-[-60%] whitespace-nowrap text-[5rem] sm:text-[6rem] md:text-[7rem] lg:text-[8rem] font-black text-gray-300/20 pointer-events-none select-none"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          >
            SERVICES
          </motion.span>

          {/* Content */}
          <div className="relative z-10 space-y-3">
            <h1 className="text-2xl md:text-3xl font-bold text-black">
              Construction Services Tailored to Build Your Success
            </h1>
            <p className="text-gray-700 text-base leading-relaxed max-w-md">
              We offer a full spectrum of construction services designed to
              deliver excellence, no matter the scale or complexity. From
              ground-up builds to detailed project management, we’ve got you
              covered.
            </p>
          </div>
        </div>

        {/* Service Cards */}
        {services.map((service) => (
          <Link
            key={service.id}
            href={service.href}
            className="group relative block h-64 overflow-hidden bg-white shadow-lg"
          >
            {/* Image with tilt */}
            <div className="relative w-full h-full transition-transform duration-500 group-hover:rotate-1">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Static title */}
            <div className="absolute bottom-0 left-0 w-full bg-white text-black p-2 text-sm font-semibold z-10">
              {service.id}. {service.title}
            </div>

            {/* Hover panel (slides up using Tailwind, not Framer Motion) */}
            <div
              className={`
        absolute bottom-0 left-0 w-full
        translate-y-full group-hover:translate-y-0
        opacity-0 group-hover:opacity-100
        transition-all duration-500 ease-out
        bg-white text-black p-4 z-20
      `}
            >
              <p className="text-sm">{service.description}</p>
              <div className="flex items-center gap-2 mt-2 text-black text-sm font-medium">
                <Eye size={16} />
                <span>View More</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* CTA Banner */}
      <div className="w-full bg-orange-500 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-around gap-6">
          <h2 className="text-4xl sm:text-3xl font-bold text-center sm:text-left">
            Start Your Construction Journey <br /> with Us Today!
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-black hover:bg-black hover:text-white transition-colors px-12 py-8 font-normal shadow-md"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <CounterBase />
    </section>
  );
}
