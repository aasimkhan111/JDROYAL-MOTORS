"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Reviews() {
  return (
    <section className="relative z-20 container mx-auto px-6 max-w-2xl -mt-16 mb-12">
      <motion.div 
        initial={false}
        whileInView={{ opacity: [0, 1], y: [20, 0] }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-border"
      >
        <div className="flex gap-4">
          <div className="text-[#002114]">
            <Quote size={28} strokeWidth={3} className="rotate-180" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground mb-1 leading-tight">
              Excellent service and transparent deals.
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Got my dream car at the best price!
            </p>
            
            <div className="flex items-center gap-3">
              <img 
                src="https://randomuser.me/api/portraits/men/32.jpg" 
                alt="Amit Sharma" 
                className="w-10 h-10 rounded-full object-cover border border-border"
              />
              <div>
                <h4 className="text-xs font-bold text-foreground">Amit Sharma</h4>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className="fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
