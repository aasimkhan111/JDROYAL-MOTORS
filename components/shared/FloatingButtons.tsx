"use client";

import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingButtons() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-50 flex flex-col gap-4">
      <AnimatePresence>
        {showScroll && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
          >
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="rounded-full w-12 h-12 shadow-lg bg-background/80 backdrop-blur-sm border-border hover:bg-muted"
              suppressHydrationWarning
            >
              <ArrowUp size={24} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        asChild
        className="rounded-full w-14 h-14 shadow-lg shadow-green-500/30 bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
        suppressHydrationWarning
      >
        <a href="https://wa.me/916362489800" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={28} />
        </a>
      </Button>

      <Button
        asChild
        className="rounded-full w-14 h-14 shadow-lg shadow-primary/30 bg-primary hover:bg-primary/90 text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 md:hidden"
        suppressHydrationWarning
      >
        <a href="tel:+916362489800">
          <Phone size={28} />
        </a>
      </Button>
    </div>
  );
}
