import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Globe, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand & Mission */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3">
            <img 
              src="https://lh3.googleusercontent.com/d/11NlyFs82ZQU0Ld5rjimVC7uVPYopXdY8" 
              alt="Here For Hope Foundation Logo" 
              className="h-12 w-auto object-contain brightness-0 invert"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-none">HERE FOR HOPE</span>
              <span className="text-[9px] tracking-[0.2em] uppercase font-semibold text-white/70">FOUNDATION</span>
            </div>
          </Link>
          <p className="text-white/70 text-sm leading-relaxed">
            Advocating for climate justice and promoting climate action. Our vision is thriving and resilient communities in harmony with nature and man.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://web.facebook.com/profile.php?id=61578462770244" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-nature transition-colors">
              <Facebook size={18} />
            </a>
            <a href="https://x.com/here7539" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-nature transition-colors">
              <Twitter size={18} />
            </a>
            <a href="https://www.instagram.com/here_7539/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-nature transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://www.linkedin.com/in/here-for-hope-foundation-undefined-6627673b7/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-nature transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link href="/about" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> About Us</Link></li>
            <li><Link href="/projects" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Our Projects</Link></li>
            <li><Link href="/gallery" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Media Gallery</Link></li>
            <li><Link href="/reports" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Our Reports</Link></li>
            <li><Link href="/blog" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> News & Blog</Link></li>
            <li><Link href="/partnership" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Earth Focus Network</Link></li>
            <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Contact Us</Link></li>
          </ul>
        </div>

        {/* Our Focus */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6">Our Focus</h4>
          <ul className="space-y-4">
            <li><Link href="/projects" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Reforestation</Link></li>
            <li><Link href="/projects" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Climate Smart Ag</Link></li>
            <li><Link href="/partnership" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Youth Empowerment</Link></li>
            <li><Link href="/donation" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Support Our Work</Link></li>
            <li><Link href="/partnership" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><ArrowRight size={14} /> Join the Network</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="text-nature shrink-0" size={20} />
              <span className="text-white/70 text-sm">Kayonza District, Eastern Province, Rwanda</span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-nature shrink-0" size={20} />
              <div className="flex flex-col">
                <span className="text-white/70 text-sm">+250 787 192 428</span>
                <a 
                  href="https://wa.me/+250787192428" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-nature text-xs font-bold hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="text-nature shrink-0" size={20} />
              <span className="text-white/70 text-sm">hereforhopefoundation@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
        <p>© {new Date().getFullYear()} Here For Hope Foundation. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
