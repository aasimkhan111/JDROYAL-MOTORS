"use client";

import { motion } from "framer-motion";
import CarCard from "@/components/features/home/CarCard";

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

export default function CarsPage() {
  return (
    <div className="bg-background min-h-screen py-24 pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">All Available Cars</h1>
          <p className="text-muted-foreground text-sm">Browse our premium collection of quality-checked used cars.</p>
        </div>

        <div className="flex flex-col gap-4">
          {DUMMY_CARS.map((car, idx) => (
            <motion.div 
              key={car.id} 
              initial={false}
              animate={{ opacity: [0, 1], y: [10, 0] }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <CarCard {...car} />
            </motion.div>
          ))}
          {/* Duplicating array to simulate more cars */}
          {DUMMY_CARS.map((car, idx) => (
            <motion.div 
              key={car.id + "_2"} 
              initial={false}
              animate={{ opacity: [0, 1], y: [10, 0] }}
              transition={{ delay: (idx + 4) * 0.1, duration: 0.5 }}
            >
              <CarCard {...car} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
