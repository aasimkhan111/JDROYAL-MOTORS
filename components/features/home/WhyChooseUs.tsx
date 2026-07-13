"use client";

import { ShieldCheck, Tag, Banknote, Headset } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { 
    title: "100% Verified Cars", 
    desc: "Quality & RC Checked", 
    icon: ShieldCheck 
  },
  { 
    title: "Best Market Price", 
    desc: "No Hidden Charges", 
    icon: Tag 
  },
  { 
    title: "Easy Finance", 
    desc: "Quick Loan Approval", 
    icon: Banknote 
  },
  { 
    title: "After-Sales Support", 
    desc: "We're Here for You", 
    icon: Headset 
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-8 pb-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h2 className="text-xl font-bold text-center mb-6 text-foreground">Why Choose Us?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div 
                key={reason.title}
                initial={false}
                whileInView={{ opacity: [0, 1], y: [20, 0] }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4 shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-[#f2fff8] border border-green-100 flex items-center justify-center text-primary shrink-0">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-foreground">{reason.title}</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">{reason.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
