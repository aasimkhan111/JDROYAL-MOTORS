"use client";

import { User, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Login functionality will be added soon!");
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center pt-16 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-md">
        <div className="glass-card rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-border">
          <div className="text-center mb-6 md:mb-8">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
              <User className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">Please login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                  <User size={18} />
                </div>
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                  <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
              <div className="flex justify-end pt-1">
                <a href="#" className="text-xs text-primary font-medium hover:underline">Forgot password?</a>
              </div>
            </div>

            <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold shadow-lg group mt-2">
              Sign In
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <div className="text-center pt-4">
              <p className="text-sm text-muted-foreground">
                Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Sign up</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
