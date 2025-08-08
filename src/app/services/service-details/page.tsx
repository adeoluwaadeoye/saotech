"use client";

import Image from "next/image";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ServicesCards from "@/components/ServicesCards";
import ScrollingBanner from "@/components/ScrollingBanner";

export default function ServiceDetailsPage() {
  return (
    <section className="text-black">
      {/* Breadcrumb */}
      <Breadcrumb
        title="Service Details"
        backgroundImage="/images/breadcrumb.jpg"
        path={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Service Details", href: "/services/service-details" },
        ]}
      />

      {/* Two-Column Section */}
      <section id="commercial" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Main Content */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Commercial Construction
            </h2>
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              Our commercial construction services are designed to deliver
              high-performance spaces for businesses, organizations, and
              institutions. Whether you&apos;re building a retail outlet, office
              complex, industrial warehouse, or hospitality venue, our team has
              the technical expertise and project management acumen to ensure
              on-time, on-budget, and on-spec delivery. With a sharp focus on
              functionality, aesthetics, and regulatory compliance, we partner
              with clients to create spaces that enhance productivity and
              elevate brand image. From pre-construction planning to final
              walkthroughs, every step is managed with transparency, efficiency,
              and dedication to quality.
            </p>
            {/* Why Choose Us */}
            <div className="bg-gray-100 py-16">
              <div className="max-w-6xl mx-auto px-4">
                <ServicesCards />
              </div>
            </div>
          </div>

          {/* Right: Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Card 1: Other Services (Orange) */}
            <div className="bg-orange-500 p-6 shadow-sm space-y-4 text-white min-h-[400px] w-full max-w-sm mx-auto">
              <h3 className="text-xl font-semibold border-b pb-2 border-orange-300">
                OTHER SERVICES
              </h3>
              <ul className="space-y-3">
                {[
                  "Project Consulting",
                  "Commercial Construction",
                  "Renovations Construction",
                  "Residential Construction",
                  "Industrial Construction",
                ].map((service, idx) => (
                  <li key={idx}>
                    <Link
                      href="/contact"
                      className="group flex items-center justify-between bg-orange-500 hover:bg-white text-sm font-medium p-3 shadow-sm transition"
                    >
                      <span className="group-hover:text-black">{service}</span>
                      <ArrowRight className="w-4 h-4 group-hover:text-black" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden shadow-sm text-white w-full max-w-sm mx-auto">
              {/* Background image */}
              <div
                className="absolute inset-0 h-full w-full bg-cover bg-center"
                style={{ backgroundImage: "url('/services/service-3.jpg')" }}
              ></div>

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/70"></div>

              {/* Content */}
              <div className="relative z-10 p-6 flex flex-col gap-6">
                {/* Heading */}
                <h3 className="text-xl font-semibold border-b pb-2 border-gray-400">
                  Say Hello!
                </h3>

                {/* Contact Info */}
                <div className="flex flex-col gap-2 text-sm">
                  <a href="tel:4065550120" className="hover:underline">
                    (406) 555-0120
                  </a>
                  <a href="mailto:info@email.com" className="hover:underline">
                    info@email.com
                  </a>
                  <Link href="/contact" className="block leading-relaxed">
                    901 N Pitt Str., Suite 170 <br />
                    Alexandria, USA
                  </Link>
                </div>

                {/* Button */}
                <Link
                  href="/contact"
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white text-center font-semibold px-5 py-3 transition"
                >
                  Send Message
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ScrollingBanner />

      <div
        className="relative bg-cover bg-center  text-white overflow-hidden  px-6 py-12 lg:px-12"
        style={{ backgroundImage: "url('/services/footer-bg.png')" }} // Replace with your actual image
      >
        <div className="absolute inset-0 bg-black bg-opacity-60" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold">
            Start Your Construction Journey with Us Today!
          </h2>
          <p className="text-sm md:text-base text-gray-200">
            From concept to completion, we deliver exceptional construction
            services tailored to your needs. Contact us now for a free
            consultation!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 transition"
          >
            Get Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <section
        className="py-20 px-6 lg:px-24 bg-white"
        id="residential-construction"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="space-y-6">
            <p className="text-orange-500 uppercase tracking-wide font-semibold">
              Residential Construction
            </p>

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Building Homes That Reflect Your Vision
            </h2>

            <p className="text-gray-700 text-lg">
              From modern family homes to luxury villas, we specialize in
              crafting residential spaces that blend aesthetics, functionality,
              and lasting quality.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span>Turnkey construction from design to delivery</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span>Energy-efficient materials and smart layouts</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span>Dedicated project managers for transparency</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 font-medium transition"
            >
              <ArrowRight className="w-4 h-4" />
              Contact Us
            </Link>
          </div>

          {/* Right: Image */}
          <div className="overflow-hidden shadow-lg">
            <Image
              src="/services/service-4.jpg"
              alt="Residential Construction"
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20 px-6 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Working Process
            </h2>
            <p className="text-gray-600 text-lg">
              From pre-construction planning to final project delivery, our
              process is built for quality, precision, and client satisfaction.
              Here’s how we bring your vision to life.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {/* Card 1 */}
            <div className="flex items-start gap-6 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="shrink-0">
                <div className="bg-orange-500 rounded-full p-4 flex items-center justify-center w-[80px] h-[80px]">
                  <Image
                    src="/services/one.svg"
                    alt="Step 1"
                    width={40}
                    height={40}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Project Planning</h3>
                <p className="text-gray-700">
                  We collaborate with clients to define scope, timelines, and
                  budgets. Every project begins with a detailed roadmap tailored
                  to your needs and site conditions.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex items-start gap-6 bg-white p-6  shadow-sm hover:shadow-md transition">
              <div className="shrink-0">
                <div className="bg-orange-500 rounded-full p-4 flex items-center justify-center w-[80px] h-[80px]">
                  <Image
                    src="/services/two.svg"
                    alt="Step 2"
                    width={40}
                    height={40}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Design Development
                </h3>
                <p className="text-gray-700">
                  Our architects and engineers refine concepts into actionable
                  blueprints—balancing design excellence, safety, and
                  buildability.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex items-start gap-6 bg-white p-6  shadow-sm hover:shadow-md transition">
              <div className="shrink-0">
                <div className="bg-orange-500 rounded-full p-4 flex items-center justify-center w-[80px] h-[80px]">
                  <Image
                    src="/services/three.svg"
                    alt="Step 3"
                    width={40}
                    height={40}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Pre-Construction</h3>
                <p className="text-gray-700">
                  We secure permits, finalize procurement, and establish site
                  logistics. Our team ensures every piece is in place before
                  breaking ground.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="flex items-start gap-6 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="shrink-0">
                <div className="bg-orange-500 rounded-full p-4 flex items-center justify-center w-[80px] h-[80px]">
                  <Image
                    src="/services/four.svg"
                    alt="Step 4"
                    width={40}
                    height={40}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Project Completion
                </h3>
                <p className="text-gray-700">
                  We deliver your building fully inspected, documented, and
                  move-in ready—with full quality assurance and client
                  walkthroughs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
