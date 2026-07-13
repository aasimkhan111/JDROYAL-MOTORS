"use client";

import { motion } from "framer-motion";
import CarCard from "./CarCard";
import { Button } from "@/components/ui/button";

const DUMMY_CARS = [
  {
    id: "1",
    image: "/pridemotors/wagonr.png",
    brand: "Maruti",
    model: "Wagon R 1.0",
    variant: "VDi • AMT",
    price: "₹2.63 lakh",
    emi: "₹6,134",
    year: "2017",
    fuel: "Petrol",
    transmission: "Auto",
    kmDriven: "74,876",
    location: "MH04",
    badge: "Top Rated"
  },
  {
    id: "2",
    image: "/pridemotors/i20.png",
    brand: "Hyundai",
    model: "i20 Sportz",
    variant: "1.2 Petrol",
    price: "₹5.45 lakh",
    emi: "₹12,731",
    year: "2019",
    fuel: "Petrol",
    transmission: "Manual",
    kmDriven: "45,200",
    location: "MH12",
    badge: "Hot Deal"
  },
  {
    id: "3",
    image: "/pridemotors/amaze.png",
    brand: "Honda",
    model: "Amaze VX",
    variant: "i-DTEC",
    price: "₹4.75 lakh",
    emi: "₹8,811",
    year: "2018",
    fuel: "Diesel",
    transmission: "Manual",
    kmDriven: "52,945",
    location: "MH04",
    badge: "Certified"
  },
  {
    id: "4",
    image: "/pridemotors/dzire.png",
    brand: "Maruti",
    model: "Dzire ZXi+",
    variant: "AMT",
    price: "₹6.95 lakh",
    emi: "₹12,451",
    year: "2020",
    fuel: "Petrol",
    transmission: "Auto",
    kmDriven: "34,800",
    location: "MH12",
    badge: "Top Rated"
  }
];

export default function CarListings() {
  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[22px] font-bold">Popular Cars</h2>
          <button className="text-primary font-bold text-sm hover:underline" suppressHydrationWarning>
            See All
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {DUMMY_CARS.map((car, idx) => (
            <motion.div 
              key={car.id} 
              initial={false}
              whileInView={{ opacity: [0, 1], y: [10, 0] }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <CarCard {...car} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6">
          <Button className="w-full h-12 bg-[#002114] text-white rounded-xl text-base font-semibold hover:bg-[#002114]/90 shadow-lg" suppressHydrationWarning>
            View All Cars
          </Button>
        </div>
      </div>
    </section>
  );
}
