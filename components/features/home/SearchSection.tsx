"use client";

import { Search, SlidersHorizontal, ShieldCheck, Tag, Banknote, Settings2 } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { name: "Quality Check", icon: ShieldCheck },
  { name: "Best Price", icon: Tag },
  { name: "Easy Finance", icon: Banknote },
  { name: "Test Drive", icon: Settings2 },
];

export default function SearchSection() {
  return (
    <section className="relative z-30 mt-6 container mx-auto px-4 sm:px-6 lg:px-8 mb-10">
      
      {/* Search Bar */}
      <motion.div 
        initial={false}
        whileInView={{ opacity: [0, 1], y: [20, 0] }}
        viewport={{ once: true }}
        className="bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-1.5 flex items-center border border-border"
      >
        <div className="pl-4 pr-2 text-muted-foreground font-bold">
          <Search size={22} strokeWidth={2.5} />
        </div>
        <input 
          type="text" 
          placeholder="Search by brand, model or city..." 
          className="flex-1 h-12 bg-transparent focus:outline-none text-foreground text-sm font-medium placeholder:text-muted-foreground placeholder:font-normal"
          suppressHydrationWarning
        />
        <button className="pr-4 pl-2 text-primary" suppressHydrationWarning>
          <SlidersHorizontal size={22} strokeWidth={2.5} />
        </button>
      </motion.div>

      {/* Feature Icons */}
      <motion.div 
        initial={false}
        whileInView={{ opacity: [0, 1], y: [20, 0] }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-4 gap-2 mt-8 max-w-2xl mx-auto"
      >
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.name} className="flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-full border border-green-100 flex items-center justify-center text-primary bg-[#f2fff8] shadow-sm">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-foreground leading-tight whitespace-nowrap">{feature.name}</span>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
