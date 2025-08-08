"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { easeOut } from "framer-motion";
import Breadcrumb from "@/components/Breadcrumb";
import CounterBase from "@/components/CounterBase";
import ScrollingBanner from "@/components/ScrollingBanner";
import CertSlide from "@/components/CertSlide"

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

const teamData = [
  {
    name: "Adeoluwa A.",
    role: "Founder & Lead Developer",
    img: "/team/ceo.jpg",
    experience: 12,
    fact: "I enjoy solving architecture challenges over coffee.",
    hobby: "UI innovation and coding marathons.",
    outsideWork: "Building digital tools for young devs.",
  },
  {
    name: "Jane Doe",
    role: "Site Engineer",
    img: "/team/jude.jpg",
    experience: 7,
    fact: "I collect structural blueprints.",
    hobby: "Sketching modernist buildings.",
    outsideWork: "Mentoring young engineers.",
  },
  {
    name: "John Smith",
    role: "Project Supervisor",
    img: "/team/john.jpg",
    experience: 9,
    fact: "I never drink coffee or eat chocolate.",
    hobby: "Mountain biking and golfing.",
    outsideWork: "Spending time with family.",
  },
  {
    name: "Joe Maxwell",
    role: "Construction Executive",
    img: "/team/joe.jpg",
    experience: 9,
    fact: "I do not like coffee or chocolate.",
    hobby: "Mountain biking and golfing.",
    outsideWork: "With my beautiful wife and three amazing kids.",
  },
];

export default function AboutPageComplete() {
  const [selected, setSelected] = useState(teamData[0]);

  return (
    <>
      <Breadcrumb
        title="About Us"
        backgroundImage="/images/breadcrumb.jpg"
        path={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      <main className="space-y-16 px-6 md:px-16 xl:px-28 py-12">
        {/* WHO WE ARE */}
        <section className="relative py-8 overflow-hidden">
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-0">
            <h2 className="text-[100px] md:text-[150px] font-bold text-gray-200 opacity-10 select-none">
              WHO WE ARE
            </h2>
          </div>

          <motion.div
            className="relative z-10 flex flex-col md:flex-row items-center gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="md:w-1/2 space-y-5">
              <h1 className="text-3xl md:text-4xl font-bold">Who We Are</h1>
              <p className="text-gray-600 leading-relaxed">
                With years of hands-on experience and a passion for precision, I
                founded this company to bridge the gap between vision and
                reality. Our mission is simple — build with integrity, lead with
                purpose, and deliver excellence in every structure.
              </p>
              <p className="text-gray-600">
                From residential masterpieces to complex commercial projects,
                our approach is always the same — smart, sustainable, and
                success-driven.
              </p>
              <p className="text-gray-600">
                We don’t just build buildings — we build partnerships. Every
                project is treated as a collaboration, where client aspirations
                meet technical expertise to create something truly lasting and
                impactful.
              </p>
              <p className="text-gray-600">
                Our foundation is built on trust, innovation, and a relentless
                drive for perfection. Whether we&apos;re crafting homes,
                offices, or industrial spaces, we combine modern techniques with
                a deep respect for craftsmanship.
              </p>
            </div>

            <div className="md:w-1/2">
              <Image
                src="/images/me.jpg"
                alt="Founder"
                width={500}
                height={500}
                className="object-cover w-full h-auto"
              />
            </div>
          </motion.div>
        </section>

        {/* JOURNEY */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-0">
            <h2 className="text-[100px] md:text-[150px] font-bold text-gray-200 opacity-10 select-none">
              JOURNEY
            </h2>
          </div>

          <motion.div
            className="relative z-10 flex flex-col md:flex-row items-center gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="md:w-1/2">
              <Image
                src="/images/journey.jpg"
                alt="Our Journey"
                width={600}
                height={500}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>

            <div className="md:w-1/2 space-y-10 border-l-2 border-gray-300 pl-6">
              <h2 className="text-2xl md:text-3xl font-semibold mb-6">
                Our Journey
              </h2>
              {[
                { year: "2017", event: "Founded the company in Lagos" },
                {
                  year: "2019",
                  event: "Completed our first 50M residential build",
                },
                { year: "2022", event: "Expanded operations to 3 new states" },
                { year: "2025", event: "ISO 9001 certification acquired" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="absolute -left-4 top-1 w-3 h-3 bg-orange-500" />
                  <h4 className="text-sm font-bold text-gray-500">
                    {item.year}
                  </h4>
                  <p className="text-gray-700">{item.event}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <CounterBase />

        {/* TEAM */}
        <section className="max-w-5xl mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row gap-8 md:h-[500px]">
            {/* Left: Detailed View */}
            <motion.div
              key={selected.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex-1 flex md:flex-row gap-4 bg-white rounded-md shadow-sm h-full"
            >
              {/* Image */}
              <div className="relative w-full md:w-[40%] h-64 md:h-full overflow-hidden rounded-l-md">
                <Image
                  src={selected.img}
                  alt={selected.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Content beside image */}
              <div className="flex flex-col justify-between w-full md:w-[60%] p-4 space-y-2 text-sm overflow-y-auto">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl text-orange-500 uppercase font-semibold">
                      {selected.name}
                    </h3>
                    <p className="text-md">{selected.role}</p>
                  </div>
                </div>

                <hr className="border-gray-200" />

                <div className="space-y-20 leading-snug text-gray-700 text-xl">
                  <div>
                    <h3 className="uppercase text-orange-500">
                      <strong>Little known fact about me</strong>
                    </h3>
                    <p className="text-sm">{selected.fact}</p>
                  </div>

                  <div>
                    <h3 className="uppercase text-orange-500">
                      <strong>My hobby</strong>
                    </h3>
                    <p className="text-sm"> {selected.hobby}</p>
                  </div>

                  <div>
                    <h3 className="uppercase text-orange-500">
                      <strong>Outside work</strong>{" "}
                    </h3>
                    <p className="text-sm">{selected.outsideWork}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Thumbnails Grid */}
            <div className="w-full md:w-[30%] grid grid-cols-2 gap-4 h-full">
              {teamData.map((member) => (
                <motion.div
                  key={member.name}
                  onClick={() => setSelected(member)}
                  whileHover={{ scale: 1.03 }}
                  className={`cursor-pointer overflow-hidden border rounded-md transition-all duration-300 ${
                    selected.name === member.name
                      ? "border-orange-500"
                      : "border-gray-200"
                  }`}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={member.img}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ScrollingBanner />

        {/* CERTIFICATIONS */}
        <CertSlide />
      </main>
    </>
  );
}
