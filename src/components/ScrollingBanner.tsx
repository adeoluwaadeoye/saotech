"use client";

import { motion } from "framer-motion";

const bannerText = "QUALITY CONSTRUCTION, ON TIME, EVERY TIME, TRUSTED EXPERTISE.";

export default function ScrollingBanner() {
  return (
    <div className="relative overflow-hidden py-6">
      <div className="flex whitespace-nowrap text-[#ECECEC] text-[40px] sm:text-[60px] lg:text-[150px] font-extrabold uppercase tracking-tight">
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className="flex items-center gap-16 pr-16"
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              repeat: Infinity,
              duration: 55,
              ease: "linear",
            }}
          >
            <span>{bannerText}</span>
            <span>{bannerText}</span>
            <span>{bannerText}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
