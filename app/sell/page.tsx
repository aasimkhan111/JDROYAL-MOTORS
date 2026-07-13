"use client";

import { useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SellCarPage() {
  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Sell Your Car</h1>
          <p className="text-muted-foreground text-base md:text-lg">Get the best market price with zero hassle.</p>
        </div>

        <div className="glass-card rounded-2xl p-6 md:p-8 shadow-xl text-center border border-border">
          <div className="w-14 h-14 md:w-20 md:h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
            <CheckCircle2 className="w-7 h-7 md:w-10 md:h-10" />
          </div>
          
          <h2 className="text-xl md:text-2xl font-bold mb-2">We Buy Premium Cars!</h2>
          <p className="text-muted-foreground mb-6 text-xs md:text-sm">
            To get an instant valuation and sell your car for the best price, please contact our founder directly.
          </p>

          <div className="bg-muted p-4 md:p-6 rounded-xl md:rounded-2xl mb-6">
            <p className="text-base md:text-lg font-semibold text-foreground mb-0.5">Naiem Bhai</p>
            <p className="text-xs md:text-sm text-muted-foreground mb-3">Founder & Owner</p>
            <a href="tel:+916362489800" className="text-2xl md:text-3xl font-bold text-primary block hover:underline transition-all">
              +91 6362489800
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <a 
              href="https://wa.me/916362489800" 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(buttonVariants({ className: "w-full h-12 md:h-14 rounded-xl text-base md:text-lg font-semibold shadow-lg shadow-green-500/20 bg-[#25D366] hover:bg-[#128C7E] text-white" }))}
            >
              Chat on WhatsApp
            </a>
            <a 
              href="tel:+916362489800"
              className={cn(buttonVariants({ variant: "outline", className: "w-full h-12 md:h-14 rounded-xl text-base md:text-lg font-semibold border-primary text-primary hover:bg-primary/5" }))}
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
