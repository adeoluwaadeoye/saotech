"use client";

import Image from "next/image";
// import Link from 'next/link';
import { Phone, Mail } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import MyCounter from "@/components/MyCounter";
import ResidentialGrid from "@/components/ResidentialGrid";

export default function ResidentialPage() {
  return (
    <section className="px-6 md:px-20 space-y-4">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        title="Residential Projects"
        backgroundImage="/images/breadcrumb.jpg" // Make sure this image exists in public/images
        path={[
          { label: "Home", href: "/" },
          { label: "projects", href: "/projects" },
          { label: "Residential Projects", href: "/projects/residential" },
        ]}
      />
      {/* 2. Large image */}
      <div className="w-full h-[400px] md:h-[500px] relative overflow-hidden shadow-lg">
        <Image
          src="/projects/bg-4.jpg"
          alt="Residential Construction Hero"
          fill
          className="object-cover"
        />
      </div>

      {/* 3. Content section */}
      <div className="flex flex-col md:flex-row gap-12 mb-4">
        {/* Left - Paragraph */}
        <div className="md:w-2/3 space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Residential Construction Expertise
          </h1>
          <p className="text-lg leading-relaxed text-gray-700">
            With more than 50 years in the manufacturing and industrial
            construction market, our approach is to understand clients’ unique
            operational and business goals and integrate them at the project
            level. From pharmaceutical facilities and semiconductor fabs to
            power generation stations and shipbuilding yards, we have the
            expertise and resources for a broad spectrum of complex and
            demanding projects.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Safety, precision, production, compliance, efficiency – we know what
            drives your industry. We facilitate a well-managed and high-quality
            project so you can keep your focus where it belongs – on
            operationalizing your new or upgraded facility.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Whether you&apos;re developing a single-family home or a large-scale
            residential complex, we bring strategic planning, design innovation,
            and operational efficiency to every stage of the project. Our team
            is committed to building spaces that reflect your vision while
            adhering to the highest standards of safety, sustainability, and
            cost-effectiveness.
          </p>
        </div>

        {/* Right - Key Contact */}
        <div className="md:w-1/3 space-y-4 mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Key Contact</h2>
          <hr className="border-t border-orange-400" />

          <div className="relative w-full h-[280px] rounded-md overflow-hidden">
            <Image
              src="/projects/staff-1.jpg"
              alt="Avi Bidichandani"
              fill
              className="object-cover"
            />
          </div>

          <div className="pt-2 space-y-2">
            <p className="font-medium text-gray-900">Avi Bidichandani</p>
            <p className="text-sm text-gray-600">
              Corporate Director of Business Development
            </p>

            <div className="flex items-center gap-2 pt-4">
              <Phone className="w-4 h-4 text-orange-500" />
              <a
                href="tel:+1234567890"
                className="text-sm text-gray-700 hover:underline"
              >
                +1 (234) 567-890
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-500" />
              <a
                href="mailto:avi@example.com"
                className="text-sm text-gray-700 hover:underline"
              >
                avi@example.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <MyCounter
        counters={[
          { end: 320, label: "Total Projects" },
          { end: 56, label: "Clients Served" },
          { end: 78, label: "Completed Sites" },
          { end: 12, label: "Awards Won" },
        ]}
      />

      <ResidentialGrid />
    </section>
  );
}
