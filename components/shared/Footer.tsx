import Link from "next/link";
import { CarFront, MapPin, Phone, Mail, Camera, Globe, Tv, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card pt-16 pb-24 md:pb-8 border-t border-border mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl text-primary-foreground">
                <CarFront size={28} />
              </div>
              <span className="text-2xl font-bold tracking-tight">Pride Motors</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your trusted partner in finding the perfect premium used car. We offer quality checked, certified cars with transparent deals.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-colors">
                <Camera size={20} />
              </Link>
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-colors">
                <Globe size={20} />
              </Link>
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-colors">
                <Tv size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/cars" className="text-muted-foreground hover:text-primary transition-colors">Browse Cars</Link></li>
              <li><Link href="/sell" className="text-muted-foreground hover:text-primary transition-colors">Sell Your Car</Link></li>
              <li><Link href="/finance" className="text-muted-foreground hover:text-primary transition-colors">Finance Calculator</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-muted-foreground">
                <MapPin className="text-primary shrink-0" size={20} />
                <a href="https://maps.app.goo.gl/V9q1RPUBgUQyDonN9" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Pride Motors Old Mumbai - Pune Road, Kundan Nagar, Kasarwadi, (Nashik-Phata) Pimpri, Pune.
                </a>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <MessageCircle className="text-green-500 shrink-0" size={20} />
                <a href="https://wa.me/916362489800" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  +91 6362489800 (WhatsApp)
                </a>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <Phone className="text-primary shrink-0" size={20} />
                <a href="tel:+917769961883" className="hover:text-primary transition-colors">+91 7769961883</a>
                <span>/</span>
                <a href="tel:+917559244852" className="hover:text-primary transition-colors">+91 7559244852</a>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <Mail className="text-primary shrink-0" size={20} />
                <span>sales@pridemotors.com</span>
              </li>
            </ul>
          </div>

          {/* Maps / Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Working Hours</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex justify-between"><span>Monday - Saturday:</span> <span className="font-medium text-foreground">9:00 AM - 8:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span className="font-medium text-foreground">10:00 AM - 5:00 PM</span></li>
            </ul>
            <div className="mt-6 h-48 rounded-xl overflow-hidden border border-border relative">
              <iframe 
                src="https://maps.google.com/maps?q=Pride+Motors+Old+Mumbai+-+Pune+Road,+Kasarwadi,+Pune&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Pride Motors Location"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Pride Motors. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-foreground transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
