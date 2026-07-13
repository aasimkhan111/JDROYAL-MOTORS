"use client";

import { Users, Car, Star, ShieldCheck } from "lucide-react";

export default function Stats() {
  const stats = [
    { label: "Happy Customers", value: "500+", icon: Users },
    { label: "Quality Cars", value: "200+", icon: Car },
    { label: "Years in Business", value: "10+", icon: ShieldCheck },
    { label: "Google Rating", value: "4.8", suffix: "★", icon: Star, color: "text-[#f59e0b]" },
  ];

  return (
    <section className="bg-[#002114] text-white pt-10 pb-20 mt-8 rounded-t-3xl relative z-10 mx-2 shadow-2xl">
      <div className="container mx-auto max-w-3xl">
        <div className="grid grid-cols-4 gap-2">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="flex flex-col items-center justify-center text-center px-1">
                <Icon size={22} className="text-[#32d87e] mb-2" strokeWidth={1.5} />
                <div className="text-[13px] md:text-sm font-bold flex items-center gap-1">
                  {stat.value}
                  {stat.suffix && <span className={stat.color}>{stat.suffix}</span>}
                </div>
                <div className="text-[9px] md:text-xs font-medium text-white/70 mt-1 leading-tight max-w-[80%]">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
