"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import Image from 'next/image';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Reports', path: '/reports' },
  { name: 'Blog', path: '/blog' },
  { name: 'Earth Focus Network', path: '/partnership' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled || !isHome ? 'bg-white shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <img 
            src="https://lh3.googleusercontent.com/d/11NlyFs82ZQU0Ld5rjimVC7uVPYopXdY8" 
            alt="Here For Hope Foundation Logo" 
            className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className={cn(
              "font-display font-bold text-lg leading-none",
              scrolled || !isHome ? "text-primary" : "text-white"
            )}>
              HERE FOR HOPE
            </span>
            <span className={cn(
              "text-[9px] tracking-[0.2em] uppercase font-semibold",
              scrolled || !isHome ? "text-primary-light" : "text-white/80"
            )}>
              FOUNDATION
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-nature",
                scrolled || !isHome ? "text-slate-700" : "text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/donation"
            className="bg-nature hover:bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all hover:shadow-lg active:scale-95"
          >
            <Heart size={16} />
            Donate Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "md:hidden p-2 rounded-lg",
            scrolled || !isHome ? "text-primary" : "text-white"
          )}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-lg font-display font-semibold text-slate-800 hover:text-nature py-2 border-b border-slate-50"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/donation"
                className="bg-nature text-white px-6 py-4 rounded-xl text-center font-bold flex items-center justify-center gap-2 mt-2"
              >
                <Heart size={20} />
                Donate Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
