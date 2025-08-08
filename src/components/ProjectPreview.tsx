"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Building2, Hammer } from "lucide-react";

const projectTabs = [
  {
    label: "Residential",
    icon: Home,
    key: "residential",
    projects: [
      {
        image: "/images/portfolio01.jpg",
        title: "Residential",
        location: "Ibadan, Oyo State",
        slug: "residential-ibadan-1",
      },
      {
        image: "/images/portfolio02.jpg",
        title: "Residential",
        location: "Abeokuta, Ogun State",
        slug: "residential-abeokuta-2",
      },
      {
        image: "/images/portfolio03.jpg",
        title: "Residential",
        location: "Akure, Ondo State",
        slug: "residential-akure-3",
      },
    ],
  },
  {
    label: "Commercial",
    icon: Building2,
    key: "commercial",
    projects: [
      {
        image: "/images/portfolio02.jpg",
        title: "Commercial",
        location: "Lagos Island, Lagos",
        slug: "commercial-lagos-1",
      },
      {
        image: "/images/portfolio03.jpg",
        title: "Commercial",
        location: "Victoria Island, Lagos",
        slug: "commercial-victoria-2",
      },
      {
        image: "/images/portfolio01.jpg",
        title: "Commercial",
        location: "Lekki Phase 1, Lagos",
        slug: "commercial-lekki-3",
      },
    ],
  },
  {
    label: "Ongoing",
    icon: Hammer,
    key: "ongoing",
    projects: [
      {
        image: "/images/portfolio03.jpg",
        title: "Ongoing",
        location: "Kano, Kano State",
        slug: "ongoing-kano-1",
      },
      {
        image: "/images/portfolio01.jpg",
        title: "Ongoing",
        location: "Enugu, Enugu State",
        slug: "ongoing-enugu-2",
      },
      {
        image: "/images/portfolio02.jpg",
        title: "Ongoing",
        location: "Abuja, FCT",
        slug: "ongoing-abuja-3",
      },
    ],
  },
];

const ProjectPreview = () => {
  const [activeTab, setActiveTab] = useState("residential");
  const activeProjects =
    projectTabs.find((tab) => tab.key === activeTab)?.projects || [];

  return (
    <section className="relative bg-white py-24 px-6 sm:px-10 lg:px-24 overflow-hidden">
      {/* Top Intro */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start justify-between gap-12 sm:gap-14 md:gap-16 mb-20 border-b border-gray-100 pb-10">
        {/* Scrolling Watermark */}
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 left-[-60%] whitespace-nowrap text-[3.5rem] sm:text-[5rem] md:text-[6rem] lg:text-[8rem] font-black text-gray-300/20 pointer-events-none z-0"
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          PROJECTS
        </motion.span>

        {/* Left Heading */}
        <div className="lg:w-1/3 pl-4 border-l-4 border-orange-500 space-y-3 sm:space-y-4">
          <p className="uppercase tracking-widest text-sm sm:text-base text-orange-500 font-semibold">
            See What We Do
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black leading-snug">
            Our Projects
          </h2>
        </div>

        {/* Right Paragraph */}
        <div className="lg:w-1/3 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed text-center lg:text-left">
          <p>
            From residential buildings to infrastructure, our work reflects a
            commitment to quality and innovation. Each project showcases our
            design-first approach and precision delivery.
          </p>
        </div>

        {/* Image */}
        <div className="hidden lg:flex w-1/3 justify-center pt-0">
          <div className="w-44 rounded-lg overflow-hidden shadow-md">
            <Image
              src="/images/portfolio02.jpg"
              alt="Intro Project"
              width={400}
              height={300}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col lg:flex-row gap-10 items-start">
        {/* Tabs */}
        <div className="flex lg:flex-col gap-0 items-start relative z-30">
          {projectTabs.map(({ key, label, icon: Icon }) => {
            const isActive = key === activeTab;
            return (
              <div key={key} className="relative group">
                <button
                  onClick={() => setActiveTab(key)}
                  className={`w-20 h-15 flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-8 h-8" />
                </button>

                {/* Tooltip OUTSIDE button */}
                <div className="pointer-events-none absolute left-[100%] top-1/2 -translate-y-1/2  opacity-0 group-hover:opacity-100 transition duration-300">
                  <span className="bg-black text-white text-xs font-medium px-8 py-6 whitespace-nowrap shadow-lg">
                    {label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="flex flex-col lg:flex-row gap-6 w-full">
          {/* Left Large Image */}
          <div className="lg:w-2/3 w-full overflow-hidden shadow-sm group relative">
            <Link href={`/projects/${activeProjects[0].slug}`}>
              <Image
                src={activeProjects[0].image}
                alt={activeProjects[0].title}
                width={1200}
                height={800}
                className="w-full h-full object-cover"
                priority
              />
              <div className="absolute bottom-0 left-0 w-full bg-black/90 text-white p-3 pl-4 text-sm flex flex-col gap-1 border-l-4 border-orange-500 translate-y-full group-hover:translate-y-0 transition-all duration-300">
                <span className="font-semibold">{activeProjects[0].title}</span>
                <span>{activeProjects[0].location}</span>
              </div>
            </Link>
          </div>

          {/* Right Two Small Images */}
          <div className="lg:w-1/3 w-full flex flex-col gap-6">
            {[activeProjects[1], activeProjects[2]].map((proj, i) => (
              <div key={i} className="overflow-hidden shadow-sm group relative">
                <Link href={`/projects/${proj.slug}`}>
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-black/90 text-white p-3 pl-4 text-sm flex flex-col gap-1 border-l-4 border-orange-500 justify-between translate-y-full group-hover:translate-y-0 transition-all duration-300">
                    <span className="font-semibold">{proj.title}</span>
                    <span>{proj.location}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectPreview;
