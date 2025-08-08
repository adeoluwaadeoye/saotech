"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sky-950 text-neutral-300 text-sm px-6 md:px-16 lg:px-24 pt-16 pb-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-neutral-800 pb-12">
        {/* Block 1: Hero CTA inside footer */}
        <div className="col-span-1 lg:col-span-2">
          <h2 className="text-2xl font-semibold text-neutral-100 mb-3">
            Build Bold with Saotech
          </h2>
          <p className="text-neutral-400 mb-5">
            From blueprint to keys-in-hand, we deliver high-integrity
            construction solutions for residential, commercial, and public-sector
            projects in Nigeria. Let&apos;s build your vision with excellence.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors">
               Hire Me <ArrowRight size={18} />
            </span>
          </Link>
        </div>

        {/* Block 2: Quick Links */}
        <div>
          <h3 className="text-neutral-100 text-lg font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-neutral-400">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white">
                Our Projects
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Block 3: Services */}
        <div>
          <h3 className="text-neutral-100 text-lg font-semibold mb-4">
            Core Services
          </h3>
          <ul className="space-y-3 text-neutral-400">
            <li>
              <Link href="/services/building" className="hover:text-white">
                Building Construction
              </Link>
            </li>
            <li>
              <Link href="/services/design" className="hover:text-white">
                Architectural & Structural Design
              </Link>
            </li>
            <li>
              <Link href="/services/renovation" className="hover:text-white">
                Renovation & Finishing
              </Link>
            </li>
            <li>
              <Link href="/services/civil" className="hover:text-white">
                Civil Engineering
              </Link>
            </li>
            <li>
              <Link href="/services/consulting" className="hover:text-white">
                Construction Consulting
              </Link>
            </li>
          </ul>
        </div>

        {/* Block 4: Contact */}
        <div>
          <h3 className="text-neutral-100 text-lg font-semibold mb-4">
            Contact Info
          </h3>
          <ul className="space-y-4 text-neutral-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-white mt-1" />
              <span>Plot 23, Allen Avenue, Ikeja, Lagos, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-white" />
              <a href="tel:+2348123456789" className="hover:text-white">
                +234 812 345 6789
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-white" />
              <a href="mailto:info@saotech.ng" className="hover:text-white">
                info@saotech.ng
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Row: Newsletter + Social + Legal */}
      <div className="max-w-7xl mx-auto mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        {/* Newsletter */}
        <div className="w-full md:w-1/2">
          <h4 className="text-neutral-100 font-semibold text-base mb-2">
            Join Our Builder&apos;s Digest
          </h4>
          <p className="text-neutral-400 mb-3">
            Get monthly insights on construction trends, safety tips, and project
            showcases in Nigeria.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-auto flex-1 px-4 py-2 rounded-md bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400"
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Social Links */}
        <div className="flex gap-5 items-center text-neutral-400 text-sm">
          <a
            href="https://facebook.com/saotech"
            target="_blank"
            aria-label="Facebook"
            className="hover:text-white"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://twitter.com/saotech"
            target="_blank"
            aria-label="Twitter"
            className="hover:text-white"
          >
            <Twitter size={18} />
          </a>
          <a
            href="https://instagram.com/saotech"
            target="_blank"
            aria-label="Instagram"
            className="hover:text-white"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://linkedin.com/company/saotech"
            target="_blank"
            aria-label="LinkedIn"
            className="hover:text-white"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>

      {/* Final Strip */}
      <div className="text-neutral-500 mt-10 text-xs border-t border-neutral-800 pt-6 text-center">
        <div className="mb-2">
          &copy; {year} Saotech Nigeria. All Rights Reserved.
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="hover:text-white">
            Terms & Conditions
          </Link>
          <Link href="/faq" className="hover:text-white">
            FAQs
          </Link>
        </div>
        <div className="mt-4">
          Powered by{" "}
          <a
            href="https://zerotech.digital"
            target="_blank"
            className="underline hover:text-white"
          >
            ZYROTECH DIGITAL
          </a>
        </div>
      </div>
    </footer>
  );
}
