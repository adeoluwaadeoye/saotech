"use client";

import { motion } from "framer-motion";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";

const CareersPage = () => {
  return (
    <main className="text-gray-800 bg-white">
      {/* BREADCRUMB */}
      <Breadcrumb
        title="Careers"
        backgroundImage="/images/breadcrumb.jpg"
        path={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Careers", href: "/about/careers" },
        ]}
      />

      {/* SECTION 1 - HERO INTRO */}
      <section className="relative z-10 min-h-screen px-6 md:px-12 py-20 bg-white flex flex-col md:flex-row items-center justify-between gap-10">
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-orange-500">Careers</span> at SAOTECH
            Construction LTD
          </h1>
          <p className="text-lg leading-relaxed text-gray-700">
            At <span className="text-orange-500 font-medium">SAOTECH</span>, we
            don&apos;t just build infrastructure — we build futures that inspire
            generations. Our construction legacy spans bridges, buildings,
            highways, and smart spaces that power modern Nigeria. But our
            foundation isn’t just concrete; it’s people. We’re looking for
            driven professionals — engineers, planners, project managers,
            artisans — who want to challenge the status quo and be part of
            something transformational. Our workplace is structured for growth,
            offering continuous learning, leadership development, and real
            responsibility from day one. This is more than a job — it’s a
            purpose-driven mission to redefine construction excellence across
            Africa.
          </p>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2"
        >
          <Image
            src="/images/spotlight-project.jpg"
            alt="Careers at SAOTECH"
            width={600}
            height={400}
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        </motion.div>
      </section>

      {/* SECTION 2 - IMAGE LEFT, TEXT RIGHT */}
      <section className="py-24 px-6 md:px-12 bg-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 w-full"
          >
            <Image
              src="/images/team-building-2.jpg"
              alt="Team collaboration"
              width={600}
              height={400}
              className="rounded shadow-lg w-full h-auto"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 w-full"
          >
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-orange-500">
              People-First Culture
            </h2>
            <p className="text-lg leading-relaxed">
              Every voice at{" "}
              <span className="text-orange-500 font-medium">SAOTECH</span>{" "}
              matters because we believe construction is fundamentally human. We
              cultivate a work environment where mentorship is a mindset and
              innovation is encouraged, not feared. From the artisans on-site to
              the engineers in the design room, every member of our team plays a
              pivotal role in shaping Nigeria’s evolving skyline. Our culture
              thrives on open dialogue, structured development programs, and a
              deep commitment to mental well-being and diversity. Whether you’re
              starting your career or stepping into leadership, you’ll find a
              home here — one where your growth is measured not just in
              promotions, but in the impact you make on communities nationwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - IMAGE RIGHT, TEXT LEFT */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 w-full"
          >
            <Image
              src="/images/construction-site.jpg"
              alt="On-site execution"
              width={600}
              height={400}
              className="rounded shadow-lg w-full h-auto"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 w-full"
          >
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-orange-500">
              Groundbreaking Work
            </h2>
            <p className="text-lg leading-relaxed">
              Whether you&apos;re in the field managing heavy equipment or
              strategizing in the boardroom,{" "}
              <span className="text-orange-500 font-medium">SAOTECH</span> is
              where forward thinkers and bold executors thrive. We tackle some
              of Nigeria’s most ambitious infrastructure projects — from
              multi-lane expressways and urban renewal programs to industrial
              zones and eco-smart campuses. Our teams leverage cutting-edge
              tools, BIM software, and lean construction methodologies to
              deliver smarter, faster, and safer results. But what truly sets us
              apart is our relentless curiosity — we question assumptions,
              rethink processes, and lead with purpose. When you join us,
              you&apos;re not just joining a construction firm; you&apos;re
              joining a movement to elevate Nigeria&apos;s built environment for
              generations to come.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 - VIDEO SECTION */}
      <section className="py-24 px-6 md:px-12 bg-gray-100 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-orange-500">
            Meet the People Behind the Projects
          </h2>
          <p className="mb-8 text-lg">
            At <span className="text-orange-500 font-medium">SAOTECH</span>, our
            strength lies not just in steel and concrete — but in the
            resilience, grit, and shared values of our people. Across Nigeria,
            from Lagos to Kano, our workforce stands united by a vision that
            places integrity, excellence, and local empowerment at the heart of
            everything we do. Our commitment goes beyond just erecting
            buildings; we create spaces that shape futures, uplift lives, and
            reflect the diverse communities we serve. This video offers a rare
            glimpse behind the curtain — showcasing not just the hands that
            build but the hearts that drive our mission. If you&apos;re ready to be
            more than just an employee and become part of something bigger, this
            is your invitation.
          </p>

          <div className="w-full aspect-video rounded overflow-hidden shadow-lg">
            <iframe
              src="https://youtu.be/GXIMQnndCVU?si=rsGMJV4dMJcUVOIn"
              title="SAOTECH Careers Video"
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </section>

      {/* SECTION 5 - PARALLAX ENDING */}
      <section
        className="relative bg-fixed bg-center bg-cover text-white py-28 px-6"
        style={{ backgroundImage: "url('/images/parallax-bg.jpg')" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-black bg-opacity-70 p-8 max-w-4xl mx-auto rounded text-center"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            <span className="text-orange-500">A Legacy</span> You Help Build
          </h2>
          <p className="text-base md:text-lg leading-relaxed mb-6">
            Your career at{" "}
            <span className="text-orange-500 font-medium">SAOTECH</span> isn’t
            just about today’s milestones — it’s about the legacy you leave
            behind. From apprenticeship to executive leadership, we provide
            structured pathways for every role, ensuring no one is left behind.
            We believe in succession planning, intergenerational mentorship, and
            hands-on experience that prepares you not just for a job, but for
            industry leadership. This is your chance to help shape the future of
            Nigeria’s infrastructure, culture, and communities. When you step
            into a role here, you&apos;re not just filling a position —
            you&apos;re laying the groundwork for innovation, for resilience,
            and for a Nigeria we can all be proud of.
          </p>

          <Link
            href="/contact/hr"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded shadow-md transition"
          >
            Visit HR Portal
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default CareersPage;
