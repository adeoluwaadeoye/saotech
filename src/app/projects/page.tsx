"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import Breadcrumb from "@/components/Breadcrumb";
import { motion } from "framer-motion";
import Link from "next/link";

export type Project = {
  id: number;
  title: string;
  category: "Residential" | "Commercial" | "Ongoing";
  location: string;
  image: string;
  description: string;
  client: string;
  completionDate: string;
  size: string;
  gallery?: string[];
};

const projects: Project[] = [
  {
    id: 1,
    title: "Lagos Residential Estate",
    category: "Residential",
    location: "Lekki, Lagos",
    image: "/projects/university.jpg",
    description:
      "A top-tier residential complex offering modern amenities and sustainable living.",
    client: "Saotech Homes Ltd.",
    completionDate: "March 2024",
    size: "10,000 sqm",
    gallery: ["/projects/university.jpg", "/projects/plaza.jpg"],
  },
  {
    id: 2,
    title: "Abuja Mall Construction",
    category: "Commercial",
    location: "Wuse, Abuja",
    image: "/projects/brewery.jpg",
    description:
      "An ultra-modern shopping mall built with eco-friendly materials and smart tech.",
    client: "Capital Retail Dev Co.",
    completionDate: "January 2023",
    size: "25,000 sqm",
    gallery: ["/projects/brewery.jpg", "/projects/university.jpg"],
  },
  {
    id: 3,
    title: "Port Harcourt Office Tower",
    category: "Commercial",
    location: "Port Harcourt, Rivers",
    image: "/projects/lekki.jpg",
    description:
      "A 14-floor corporate office building with cutting-edge design and energy efficiency.",
    client: "South Oil Corp.",
    completionDate: "August 2022",
    size: "18,000 sqm",
    gallery: ["/projects/lekki.jpg", "/projects/estate.jpg"],
  },
  {
    id: 4,
    title: "Enugu Smart Homes",
    category: "Residential",
    location: "Independence Layout, Enugu",
    image: "/projects/highrise.jpg",
    description:
      "A gated community of IoT-enabled smart homes, built for modern living.",
    client: "EastTech Developments",
    completionDate: "December 2024",
    size: "12,000 sqm",
    gallery: ["/projects/highrise.jpg", "/projects/lekki.jpg"],
  },
  {
    id: 5,
    title: "Ibadan Flyover Project",
    category: "Ongoing",
    location: "Ibadan, Oyo State",
    image: "/projects/estate.jpg",
    description:
      "A major infrastructure project to ease congestion with state-of-the-art engineering.",
    client: "Oyo State Government",
    completionDate: "Expected June 2026",
    size: "5 km stretch",
    gallery: ["/projects/estate.jpg", "/projects/highrise.jpg"],
  },
  {
    id: 6,
    title: "Kaduna Convention Centre",
    category: "Commercial",
    location: "Kaduna City",
    image: "/projects/plaza.jpg",
    description:
      "A multi-use convention centre for events, trade shows, and community development.",
    client: "Kaduna State Investments",
    completionDate: "April 2025",
    size: "30,000 sqm",
    gallery: ["/projects/plaza.jpg", "/projects/estate.jpg"],
  },
];

export default function ProjectsPage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleOpenModal = (project: Project) => {
    setActiveProject(project);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setActiveProject(null);
    document.body.style.overflow = "";
  };

  return (
    <div>
      {/* Breadcrumb */}
      <Breadcrumb
        title="Projects"
        backgroundImage="/images/breadcrumb.jpg"
        path={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
        ]}
      />
    <div className="px-6  mx-auto">
      {/* Project Rows */}
      {[0, 2, 4].map((startIdx) => (
        <div
          key={startIdx}
          className="flex flex-col md:flex-row gap-6 mt-4 mb-6"
        >
          {[0, 1].map((offset) => {
            const project = projects[startIdx + offset];
            return project ? (
              <div key={project.id} className="flex-1">
                <ProjectCard
                  project={project}
                  onClick={() => handleOpenModal(project)}
                />
              </div>
            ) : null;
          })}
        </div>
      ))}

      <section
        className="relative h-[500px] md:h-[600px] bg-fixed bg-center bg-cover bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: "url('/images/project-bg.jpg')" }}
      >

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <h2 className="text-3xl text-black md:text-5xl font-bold mb-4">
            Start Your Construction Journey with Us Today!
          </h2>
          <p className="text-lg md:text-xl mb-6">
            From concept to completion, we deliver exceptional construction
            services tailored to your needs. Contact us now for a free
            consultation!
          </p>

          <Link
            href="/contact"
            className="inline-block bg-orange-500 text-white text-sm font-medium px-6 py-3 hover:bg-orange-600 transition"
          >
            Get Consultation
          </Link>
        </motion.div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={handleCloseModal} />
        )}
      </AnimatePresence>
    </div>
    </div>
  );
}
