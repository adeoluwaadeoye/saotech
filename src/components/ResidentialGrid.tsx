// components/ResidentialGrid.tsx
"use client";

import { useState } from "react";
import Masonry from "react-masonry-css";
import Image from "next/image";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { Eye } from "lucide-react";

interface Project {
  id: number;
  title: string;
  image: string;
  category: string;
  description: string;
}

const allProjects: Project[] = [
  {
    id: 1,
    title: "Lagos Smart Homes",
    image: "/projects/lekki.jpg",
    category: "Villa",
    description: "Smart home in Lagos with IoT features and modern finishes.",
  },
  {
    id: 2,
    title: "Victoria Island Highrise",
    image: "/projects/brewery.jpg",
    category: "Apartment",
    description: "Luxury highrise with stunning waterfront views and modern amenities.",
  },
  {
    id: 3,
    title: "Banana Island Mansion",
    image: "/projects/lekki.jpg",
    category: "Luxury",
    description: "Ultra-modern Banana Island mansion with premium finishes.",
  },
  {
    id: 4,
    title: "Lekki Terrace Homes",
    image: "/projects/estate.jpg",
    category: "Terrace",
    description: "Affordable luxury terrace housing in the heart of Lekki.",
  },
  {
    id: 5,
    title: "Ikoyi Duplex",
    image: "/projects/highrise.jpg",
    category: "Duplex",
    description: "Spacious duplex in Ikoyi with private garden and rooftop lounge.",
  },
  {
    id: 6,
    title: "Abuja Estate Homes",
    image: "/projects/plaza.jpg",
    category: "Estate",
    description: "Large-scale estate development with green spaces in Abuja.",
  },
    {
    id: 7,
    title: "Lekki Terrace Homes",
    image: "/projects/plaza.jpg",
    category: "Terrace",
    description: "Affordable luxury terrace housing in the heart of Lekki.",
  },
  {
    id: 8,
    title: "Ikoyi Duplex",
    image: "/projects/highrise.jpg",
    category: "Duplex",
    description: "Spacious duplex in Ikoyi with private garden and rooftop lounge.",
  },
  {
    id: 9,
    title: "Abuja Estate Homes",
    image: "/projects/plaza.jpg",
    category: "Estate",
    description: "Large-scale estate development with green spaces in Abuja.",
  },
];

const ResidentialGrid = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 3);
      setLoading(false);
    }, 1000);
  };

  const projectsToDisplay = allProjects.slice(0, visibleCount);

  const breakpointColumnsObj = {
    default: 3,
    1100: 2,
    700: 1,
  };

  return (
    <section className="my-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        More Residential Projects
      </h2>

      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex gap-6"
        columnClassName="space-y-6"
      >
        {projectsToDisplay.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSelected(project)}
            className="bg-white shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="relative h-60 w-full group overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition"
              >
                <Eye className="text-white w-8 h-8 mb-2" />
                <span className="text-white text-sm">View Project</span>
              </motion.div>
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500">{project.category}</p>
            </div>
          </motion.div>
        ))}

        {loading &&
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-100 animate-pulse h-80 w-full rounded"
            ></div>
          ))}
      </Masonry>

      {visibleCount < allProjects.length && !loading && (
        <div className="text-center mt-8">
          <button
            onClick={loadMore}
            className="bg-orange-500 text-white px-6 py-2 hover:bg-orange-600 transition"
          >
            Load More
          </button>
        </div>
      )}

      {/* Modal */}
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <Dialog.Panel className="bg-white max-w-lg w-full p-6 rounded shadow-lg relative">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>
            {selected && (
              <>
                <div className="relative h-64 w-full mb-4">
                  <Image
                    src={selected.image}
                    alt={selected.title}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{selected.title}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Category: {selected.category}
                </p>
                <p className="text-gray-700">{selected.description}</p>
              </>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  );
};

export default ResidentialGrid;