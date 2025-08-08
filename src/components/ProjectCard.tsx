"use client";

import { Eye } from "lucide-react";
import Image from "next/image";
import { Project } from "@/types/project";

type Props = {
  project: Project;
  onClick: () => void;
};

export default function ProjectCard({ project, onClick }: Props) {
  return (
    <div className="group relative overflow-hidden shadow-md">
      {/* Image */}
      <div className="relative w-full h-[420px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Slide-in Overlay Box */}
      <div
        className="absolute bottom-4 right-4 w-[85%] md:w-[70%] bg-white/90 text-black p-4 shadow-lg 
  opacity-0 translate-x-10 pointer-events-none 
  group-hover:opacity-100 group-hover:translate-x-4 group-hover:pointer-events-auto 
  transition-all duration-500 ease-in-out"
      >
        <div className="text-xs uppercase tracking-widest font-medium text-gray-600">
          {project.category}
        </div>
        <div className="text-sm text-gray-800">{project.location}</div>
        <p className="text-sm mt-2 line-clamp-3">{project.description}</p>
        <button
          onClick={onClick}
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-black hover:text-orange-500 transition-colors"
        >
          <Eye className="w-4 h-4" />
          See More
        </button>
      </div>
    </div>
  );
}
