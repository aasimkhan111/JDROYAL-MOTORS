"use client";

import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export default function EnquiryPage() {
  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Contact Us</h1>
          <p className="text-muted-foreground text-base md:text-lg">We'd love to hear from you. Visit our showroom or get in touch.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* Contact Details */}
          <div className="space-y-4 md:space-y-6">
            <div className="glass-card p-4 md:p-6 rounded-xl md:rounded-2xl border border-border flex gap-3 md:gap-4 items-start">
              <div className="bg-primary/10 p-2 md:p-3 rounded-full text-primary shrink-0">
                <MapPin className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-base md:text-lg mb-1">Our Showroom</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  JD Royal Motors Wakad Gaon Road, Shedge Vasti, Ganesh Mandir, Wakad, Pune, Pimpri-Chinchwad, Maharashtra 411057
                </p>
              </div>
            </div>

            <div className="glass-card p-4 md:p-6 rounded-xl md:rounded-2xl border border-border flex gap-3 md:gap-4 items-start">
              <div className="bg-primary/10 p-2 md:p-3 rounded-full text-primary shrink-0">
                <Phone className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-base md:text-lg mb-1">Call Us</h3>
                <div className="flex flex-col gap-1 text-sm md:text-base">
                  <a href="tel:+917066966695" className="text-muted-foreground hover:text-primary transition-colors">+91 7066966695</a>
                  <a href="tel:+917823828320" className="text-muted-foreground hover:text-primary transition-colors">+91 7823828320</a>
                  <a href="tel:+918007777528" className="text-muted-foreground hover:text-primary transition-colors">+91 8007777528</a>
                  <a href="tel:+917066966495" className="text-muted-foreground hover:text-primary transition-colors">+91 7066966495</a>
                </div>
              </div>
            </div>

            <div className="glass-card p-4 md:p-6 rounded-xl md:rounded-2xl border border-border flex gap-3 md:gap-4 items-start">
              <div className="bg-green-500/10 p-2 md:p-3 rounded-full text-green-500 shrink-0">
                <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-base md:text-lg mb-1">WhatsApp</h3>
                <a href="https://wa.me/917066966695" target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-muted-foreground hover:text-green-500 transition-colors">
                  +91 7066966695
                </a>
              </div>
            </div>

            <div className="glass-card p-4 md:p-6 rounded-xl md:rounded-2xl border border-border flex gap-3 md:gap-4 items-start">
              <div className="bg-primary/10 p-2 md:p-3 rounded-full text-primary shrink-0">
                <Mail className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-base md:text-lg mb-1">Email</h3>
                <a href="mailto:sales@jdroyalmotors.com" className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors">
                  sales@jdroyalmotors.com
                </a>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="h-64 md:h-full md:min-h-[400px] rounded-2xl md:rounded-3xl overflow-hidden border border-border shadow-lg md:shadow-xl relative mt-4 md:mt-0">
            <iframe 
              src="https://maps.google.com/maps?q=JD+Royal+Motors+Wakad+Gaon+Road,+Shedge+Vasti,+Ganesh+Mandir,+Wakad,+Pune&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="JD Royal Motors Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
