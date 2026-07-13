"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CarFront, Heart, FileText, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StickyBottomNav() {
  const pathname = usePathname();
  
  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Cars", href: "/cars", icon: CarFront },
    { name: "Sell Car", href: "/sell", icon: Heart },
    { name: "Enquiry", href: "/enquiry", icon: FileText },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border pb-safe pt-2 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-center h-14">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive && "text-primary")} />
              <span className={cn("text-[10px] font-medium", isActive && "font-bold")}>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
