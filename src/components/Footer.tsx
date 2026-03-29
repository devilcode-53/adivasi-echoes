import { Mail, Phone, Heart } from "lucide-react";
import warliPattern from "@/assets/warli-pattern.jpg";

const Footer = () => (
  <footer className="tribal-gradient-dark text-tribal-cream relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <img src={warliPattern} alt="" className="w-full h-full object-cover" loading="lazy" />
    </div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl font-bold mb-4 text-tribal-ochre">Tribal India</h3>
          <p className="text-tribal-sand/80 text-sm leading-relaxed">
            Exploring the rich heritage and cultural diversity of India's tribal communities.
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold mb-4 text-tribal-ochre">Quick Links</h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-tribal-sand/80">
            <a href="/states" className="hover:text-tribal-ochre transition-colors">States & Tribes</a>
            <a href="/gallery" className="hover:text-tribal-ochre transition-colors">Gallery</a>
            <a href="/art" className="hover:text-tribal-ochre transition-colors">Art & Craft</a>
            <a href="/education" className="hover:text-tribal-ochre transition-colors">Education</a>
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold mb-4 text-tribal-ochre">Contact Us</h3>
          <div className="space-y-3 text-sm">
            <a href="mailto:kajalpradhan900@gmail.com" className="flex items-center gap-2 text-tribal-sand/80 hover:text-tribal-ochre transition-colors">
              <Mail size={16} /> kajalpradhan900@gmail.com
            </a>
            <a href="tel:6372267165" className="flex items-center gap-2 text-tribal-sand/80 hover:text-tribal-ochre transition-colors">
              <Phone size={16} /> 6372267165
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-tribal-terracotta/30 text-center text-sm text-tribal-sand/60">
        <p className="flex items-center justify-center gap-1">
          Made with <Heart size={14} className="text-tribal-terracotta" /> for India's Tribal Heritage
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
