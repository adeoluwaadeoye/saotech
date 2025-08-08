"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import ScrollingBanner from "@/components/ScrollingBanner";

const ContactPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const res = await fetch("https://formspree.io/f/xjkoarjr", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      form.reset();
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section className="bg-white pt-20 px-6 md:px-16 lg:px-1">
      <Breadcrumb
        title="Service Details"
        backgroundImage="/images/breadcrumb.jpg"
        path={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <div className="text-center mt-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Get in Touch
        </h1>
        <p className="text-gray-600 mt-3 text-base md:text-lg max-w-xl mx-auto">
          We’d love to hear about your project. Drop us a message and we’ll get back to you.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-stretch gap-12 min-h-[600px]">
        <div className="w-full md:w-1/2 h-96 md:h-auto">
          <Image
            src="/images/contact-image.jpg"
            alt="Contact"
            width={800}
            height={800}
            className="w-full h-full object-cover shadow-lg"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-center mb-1">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Let’s Talk About Your Project
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:outline-none focus:border-orange-500 transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:outline-none focus:border-orange-500 transition-colors"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:outline-none focus:border-orange-500 transition-colors resize-none"
            />
            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-3 font-semibold hover:bg-orange-600 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="mt-12 w-full h-[400px] shadow-xl">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.9047877162097!2d3.3792058161080134!3d6.524379700000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8c8f74b9347d%3A0x60d9c15b2d1dc63c!2sLagos%20Island!5e0!3m2!1sen!2sng!4v1610000000000!5m2!1sen!2sng"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Contact Details & Social Icons */}
      <div className="mt-12 bg-gray-100 py-12 px-6 md:px-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-gray-800">
        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
          <p className="flex items-center gap-2 mb-3">
            <Phone className="w-5 h-5 text-orange-500" />
            +234 701 234 5678
          </p>
          <p className="flex items-center gap-2 mb-3">
            <Mail className="w-5 h-5 text-orange-500" />
            info@yourcompany.com
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-500" />
            20 Broad Street, Lagos Island, Nigeria
          </p>
        </div>

        {/* Office Hours */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Office Hours</h3>
          <p className="mb-2">Monday - Friday: 9:00 AM - 5:00 PM</p>
          <p className="mb-2">Saturday: 10:00 AM - 2:00 PM</p>
          <p>Sunday: Closed</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <Link href="#" aria-label="Facebook">
              <Facebook className="w-6 h-6 text-orange-500 hover:text-orange-600 transition" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="w-6 h-6 text-orange-500 hover:text-orange-600 transition" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="w-6 h-6 text-orange-500 hover:text-orange-600 transition" />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Twitter className="w-6 h-6 text-orange-500 hover:text-orange-600 transition" />
            </Link>
          </div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 bg-white border border-orange-500 text-orange-500 px-6 py-4 shadow-xl z-50"
          >
            <p className="font-semibold">Message sent successfully!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollingBanner />
    </section>
  );
};

export default ContactPage;
