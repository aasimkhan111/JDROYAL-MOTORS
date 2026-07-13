"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall, CarFront, Home, Heart, FileText, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#002114] shadow-lg' : 'bg-transparent absolute'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="text-white">
              <CarFront size={32} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-white text-xl font-bold tracking-widest leading-none">JD ROYAL MOTORS</span>
              <span className="text-white/70 text-[9px] tracking-widest font-medium uppercase mt-1">Premium Used Cars</span>
            </div>
          </Link>

          {/* Desktop Nav - Hidden on mobile as per design */}
          <div className="hidden md:flex items-center gap-8 text-white font-medium">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <Link href="/cars" className="hover:text-accent transition-colors">Buy Car</Link>
            <Link href="/sell" className="hover:text-accent transition-colors">Sell Car</Link>
            <Link href="/finance" className="hover:text-accent transition-colors">Finance</Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <a href="tel:+917066966695" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <PhoneCall size={18} />
            </a>
            <div onClick={toggleMenu} role="button" className="w-10 h-10 rounded-full border border-white/20 flex md:hidden items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer" suppressHydrationWarning>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#002114] border-t border-white/10 shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 text-white">
              <Link href="/" onClick={toggleMenu} className="flex items-center gap-4 px-4 py-3 text-lg font-medium rounded-xl hover:bg-white/10 transition-colors">
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link href="/cars" onClick={toggleMenu} className="flex items-center gap-4 px-4 py-3 text-lg font-medium rounded-xl hover:bg-white/10 transition-colors">
                <CarFront size={20} />
                <span>Cars</span>
              </Link>
              <Link href="/sell" onClick={toggleMenu} className="flex items-center gap-4 px-4 py-3 text-lg font-medium rounded-xl hover:bg-white/10 transition-colors">
                <Heart size={20} />
                <span>Sell Car</span>
              </Link>
              <Link href="/enquiry" onClick={toggleMenu} className="flex items-center gap-4 px-4 py-3 text-lg font-medium rounded-xl hover:bg-white/10 transition-colors">
                <FileText size={20} />
                <span>Enquiry</span>
              </Link>
              <Link href="/profile" onClick={toggleMenu} className="flex items-center gap-4 px-4 py-3 text-lg font-medium rounded-xl hover:bg-white/10 transition-colors">
                <User size={20} />
                <span>Profile</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
