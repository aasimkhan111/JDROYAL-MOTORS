"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin, Fuel, Settings, Users, FileText, Phone, MessageCircle, ShieldCheck, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { use } from "react";

const DUMMY_CAR = {
  brand: "BMW",
  model: "3 Series",
  variant: "330i M Sport",
  price: "₹ 45.50 Lakh",
  images: [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2070",
    "https://images.unsplash.com/photo-1617814076367-b7c768c74b98?q=80&w=2070",
    "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?q=80&w=2070",
  ],
  specs: {
    engine: "1998 cc", power: "254.79 bhp", mileage: "13.02 kmpl", fuel: "Petrol", 
    transmission: "Automatic", ownership: "1st Owner", insurance: "Valid till Oct 2024", rto: "MH01"
  },
  features: ["ABS", "6 Airbags", "Reverse Camera", "Touchscreen", "Apple CarPlay", "Sunroof", "Cruise Control", "Push Button Start"]
};

export default function CarDetailsClient({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="bg-background min-h-screen pt-4 pb-24 md:py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Gallery */}
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="aspect-video w-full rounded-3xl overflow-hidden relative shadow-lg"
              >
                <img src={DUMMY_CAR.images[activeImage]} className="w-full h-full object-cover" alt="Car" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">Top Model</span>
                </div>
              </motion.div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {DUMMY_CAR.images.map((img, idx) => (
                  <button 
                    key={idx} onClick={() => setActiveImage(idx)}
                    className={`flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt="Thumb" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6 border-b border-border pb-4">Specifications</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: "Engine", value: DUMMY_CAR.specs.engine, icon: Settings },
                  { label: "Power", value: DUMMY_CAR.specs.power, icon: Settings },
                  { label: "Mileage", value: DUMMY_CAR.specs.mileage, icon: Fuel },
                  { label: "Fuel", value: DUMMY_CAR.specs.fuel, icon: Fuel },
                  { label: "Transmission", value: DUMMY_CAR.specs.transmission, icon: Settings },
                  { label: "Ownership", value: DUMMY_CAR.specs.ownership, icon: Users },
                  { label: "Insurance", value: DUMMY_CAR.specs.insurance, icon: ShieldCheck },
                  { label: "Registration", value: DUMMY_CAR.specs.rto, icon: FileText },
                ].map((spec, i) => {
                  const Icon = spec.icon;
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Icon size={16} /> {spec.label}
                      </div>
                      <div className="font-semibold text-foreground">{spec.value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Features */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6 border-b border-border pb-4">Key Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {DUMMY_CAR.features.map(f => (
                  <div key={f} className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="text-green-500" size={18} /> {f}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Pricing & Actions */}
          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-6 shadow-xl sticky top-24">
              <h1 className="text-3xl font-bold text-foreground leading-tight mb-1">{DUMMY_CAR.brand} {DUMMY_CAR.model}</h1>
              <p className="text-muted-foreground text-lg mb-6">{DUMMY_CAR.variant}</p>
              
              <div className="text-4xl font-bold text-primary mb-2">{DUMMY_CAR.price}</div>
              <p className="text-sm text-muted-foreground mb-8 border-b border-border pb-6">EMI starts @ ₹75,000 / month</p>
              
              <div className="space-y-4">
                <Button className="w-full h-14 rounded-xl text-lg font-semibold shadow-lg">
                  Book Test Drive
                </Button>
                <Button variant="outline" className="w-full h-14 rounded-xl text-lg font-semibold border-primary text-primary hover:bg-primary/5">
                  Reserve Car
                </Button>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border mt-4">
                  <Button variant="outline" className="h-12 rounded-xl flex items-center gap-2 border-border text-foreground">
                    <Phone size={18} /> Call Dealer
                  </Button>
                  <Button className="h-12 rounded-xl bg-[#25D366] hover:bg-[#25D366]/90 text-white flex items-center gap-2 shadow-sm">
                    <MessageCircle size={18} /> WhatsApp
                  </Button>
                </div>
              </div>

              <div className="mt-8 bg-muted/50 rounded-2xl p-4 flex items-start gap-4 border border-border/50">
                <ShieldCheck className="text-primary mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-semibold text-foreground">JD Royal Motors Promise</h4>
                  <p className="text-sm text-muted-foreground">1-Year Warranty • 15-Day Return • 200-Point Inspection</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
