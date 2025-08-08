"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbProps {
  title: string;
  backgroundImage: string;
  path: {
    label: string;
    href: string;
  }[];
}

export default function Breadcrumb({ title, backgroundImage, path }: BreadcrumbProps) {
  return (
    <div className="relative w-full h-[150px] md:h-[350px] lg:h-[250px]">
      <Image
        src={backgroundImage}
        alt={title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-10 lg:px-20 text-white z-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{title}</h1>
        <nav className="mt-3 text-sm sm:text-base">
          <ol className="flex items-center flex-wrap gap-1">
            {path.map((item, index) => (
              <li key={index} className="flex items-center gap-1">
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
                {index < path.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-white opacity-70" />
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
