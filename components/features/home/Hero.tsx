"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative pt-20 pb-12 overflow-hidden bg-primary min-h-[450px] flex items-center">
      {/* Background with gradient and image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent z-10" />
        {/* Hero Image */}
        <img
          src="/pridemotors/7.png"
          alt="Premium Showroom"
          className="absolute right-0 top-20 h-[calc(100%-5rem)] w-full md:w-2/3 object-cover object-top opacity-100"
        />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-20" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col justify-end h-full">
        <div className="max-w-xl pt-28">
          <motion.h1 
            initial={false}
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-5xl font-bold leading-[1.15] text-white mb-3"
          >
            Drive Your <br />
            <span className="text-[#32d87e]">Dream Car</span>
          </motion.h1>
          
          <motion.div 
            initial={false}
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-200 text-xs md:text-lg space-y-1 mb-5 font-medium"
          >
            <p>Quality Pre-Owned Cars.</p>
            <p>Trust. Transparency. Value.</p>
          </motion.div>
          
          <motion.div
            initial={false}
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-[#32d87e] font-[cursive] text-3xl md:text-4xl mb-1">Naiem Bhai</p>
            <p className="text-gray-300 text-sm md:text-base font-medium tracking-wide">Founder & Owner</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
