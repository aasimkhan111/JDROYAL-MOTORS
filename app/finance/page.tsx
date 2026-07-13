"use client";

import { useState } from "react";
import { Calculator, Percent, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FinancePage() {
  const [amount, setAmount] = useState(1000000);
  const [downPayment, setDownPayment] = useState(200000);
  const [interest, setInterest] = useState(9.5);
  const [tenure, setTenure] = useState(60);

  const calculateEMI = () => {
    const p = amount - downPayment;
    const r = interest / 12 / 100;
    const n = tenure;
    if (p <= 0 || r === 0 || n === 0) return 0;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Car Loan <span className="text-primary">EMI Calculator</span></h1>
          <p className="text-muted-foreground text-lg">Calculate your monthly EMI and plan your car purchase easily.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card rounded-3xl p-8 shadow-lg space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold">Car Price</label>
                <span className="text-primary font-bold">₹ {amount.toLocaleString()}</span>
              </div>
              <input 
                type="range" min={100000} max={10000000} step={50000} value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full accent-primary" 
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold">Down Payment</label>
                <span className="text-primary font-bold">₹ {downPayment.toLocaleString()}</span>
              </div>
              <input 
                type="range" min={0} max={amount} step={10000} value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-primary" 
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold">Interest Rate (%)</label>
                <span className="text-primary font-bold">{interest}%</span>
              </div>
              <input 
                type="range" min={7} max={20} step={0.1} value={interest}
                onChange={(e) => setInterest(Number(e.target.value))}
                className="w-full accent-primary" 
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold">Loan Tenure (Months)</label>
                <span className="text-primary font-bold">{tenure} Months</span>
              </div>
              <input 
                type="range" min={12} max={84} step={12} value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full accent-primary" 
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-8 shadow-xl bg-primary text-white text-center">
              <h3 className="text-lg font-medium opacity-90 mb-2">Your Monthly EMI</h3>
              <div className="text-5xl font-bold mb-8">₹ {calculateEMI().toLocaleString()}</div>
              
              <div className="grid grid-cols-2 gap-4 text-left border-t border-white/20 pt-6">
                <div>
                  <div className="text-white/70 text-sm mb-1">Principal Amount</div>
                  <div className="font-semibold text-lg">₹ {(amount - downPayment).toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-white/70 text-sm mb-1">Total Interest</div>
                  <div className="font-semibold text-lg">₹ {(calculateEMI() * tenure - (amount - downPayment)).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <Button className="w-full h-14 rounded-xl text-lg font-semibold shadow-lg">
              Apply for Loan Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
