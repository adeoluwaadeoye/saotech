'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Project } from '@/types/project';
import Link from 'next/link';

type Props = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4 py-6 overflow-y-auto"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white max-w-4xl w-3xl shadow-lg overflow-hidden"
      >
        {/* Header image */}
        <div className="relative w-full h-[200px]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-2xl bg-black/70 p-3 rounded-full hover:bg-black"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div>
            <h2 className="text-2xl font-semibold">{project.title}</h2>
            <p className="text-sm text-gray-600">{project.category} · {project.location}</p>
          </div>

          {/* Description */}
          <p className="text-gray-800">{project.description}</p>

          {/* Project Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-700">
            <div>
              <span className="font-semibold">Client:</span> {project.client}
            </div>
            <div>
              <span className="font-semibold">Completed:</span> {project.completionDate}
            </div>
            <div>
              <span className="font-semibold">Size:</span> {project.size}
            </div>
          </div>

          {/* Gallery */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Gallery</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {project.gallery?.map((img, idx) => (
                <div key={idx} className="relative w-full h-40 rounded overflow-hidden">
                  <Image src={img} alt={`Gallery ${idx}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-block bg-orange-500 text-white text-sm font-medium px-6 py-3 rounded hover:bg-orange-700 transition"
            >
              Contact Us About This Project
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
