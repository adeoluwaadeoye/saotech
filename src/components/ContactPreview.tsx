"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Linkedin, Instagram, Facebook, X as XIcon } from "lucide-react";

const ContactPreview = () => {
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
    <section className="bg-white pt-20 px-6 md:px-16 lg:px-24">
      {/* CEO Section */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Meet Our CEO – Oluwatunmishe Adegbasa
        </h1>
        <p className="text-gray-600 mt-3 text-base md:text-lg max-w-xl mx-auto">
          With over 15 years of experience delivering landmark projects, Bola leads the team with vision and precision.
        </p>
      </div>

      {/* CEO Card */}
      <div className="relative bg-gray-100 rounded-xl flex flex-col md:flex-row items-center justify-between p-6 md:p-10 shadow-lg">
        <div className="relative w-full md:w-1/3 flex flex-col items-center md:items-start -mt-20 md:-mt-32">
          <Image
            src="/images/team-member-2.jpg"
            alt="Adegbasa"
            width={290}
            height={400}
            className="object-cover shadow-xl border-4 border-orange-400"
          />
          <div className="mt-4 text-center md:text-left">
            <h3 className="text-xl font-bold text-gray-800">Oluwatunmishe Adegbasa</h3>
            <p className="text-sm text-gray-600 mb-2">Chief Executive Officer</p>
            <div className="flex gap-4 justify-center md:justify-start mt-2">
              {[Linkedin, Instagram, Facebook, XIcon].map((Icon, i) => (
                <Link key={i} href="#" className="text-gray-700 hover:text-orange-500" aria-label={Icon.displayName}>
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full md:w-2/3 mt-10 md:mt-0 md:ml-12 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            BOOK CONSULTATION
          </h2>
          <p className="text-gray-700 mb-6 max-w-md text-base md:text-lg">
            Whether you&apos;re initiating a major development or refining a current project, Bola is available for high-level consultation and strategic insights.
          </p>
          <Link
            href="/contact"
            className="inline-block w-max px-6 py-3 bg-orange-500 text-white font-semibold hover:bg-orange-500 transition"
          >
            Contact Me
          </Link>
        </div>
      </div>

      {/* Fixed Background Section */}
      <div
        className="relative mt-0 w-full"
        style={{
          backgroundImage: "url('/images/about-experience.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="w-full h-[750px] md:h-[850px] bg-black/40 flex items-end">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative z-10 -mb-16 w-full"
          >
            <div className="bg-orange-500 shadow-xl px-6 py-4 md:py-12 md:px-12 flex items-center justify-between gap-6 md:gap-12 w-full max-w-4xl ml-0 mx-auto">
              <div className="flex flex-col items-start">
                <div className="text-white text-6xl md:text-8xl font-['Bebas Neue',sans-serif] font-black leading-none">
                  12+
                </div>
                <div className="text-white text-sm md:text-lg font-bold uppercase tracking-wide">
                  Years of Experience
                </div>
              </div>
              <div className="hidden md:block h-16 w-[2px] bg-white opacity-70" />
              <div className="flex flex-col justify-center">
                <p className="text-white font-bold text-base md:text-xl uppercase tracking-wide">
                  We Are the Leading Company
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="py-24">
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

          <div className="w-full md:w-1/2 flex flex-col justify-center">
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
                className="bg-orange-500 text-white px-6 py-3 font-semibold hover:bg-orange-500 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 bg-white border border-orange-500 text-orange-500 px-6 py-4 rounded shadow-xl z-50"
          >
            <p className="font-semibold">Message sent successfully!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactPreview;
