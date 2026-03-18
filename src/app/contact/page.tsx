"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowRight, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-accent/30 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold text-primary mb-6"
          >
            Get in Touch
          </motion.h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Have questions about our work or want to visit our projects? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-nature/10 rounded-2xl flex items-center justify-center text-nature shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Head Office</h4>
                    <p className="text-slate-600">Kayonza District, Eastern Province, Rwanda</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-nature/10 rounded-2xl flex items-center justify-center text-nature shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Phone & WhatsApp</h4>
                    <p className="text-slate-600">+250 787 192 428</p>
                    <a 
                      href="https://wa.me/+250787192428" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-nature font-bold text-sm hover:underline flex items-center gap-1 mt-1"
                    >
                      Chat on WhatsApp <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-nature/10 rounded-2xl flex items-center justify-center text-nature shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Email</h4>
                    <p className="text-slate-600">hereforhopefoundation@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-primary rounded-3xl text-white">
              <MessageSquare size={32} className="text-accent mb-6" />
              <h3 className="text-2xl font-display font-bold mb-4">Visit Us</h3>
              <p className="text-white/70 mb-6">
                Our team is always happy to host partners and donors at our project sites in Kayonza, Bugesera, and Gatsibo.
              </p>
              <button className="w-full py-3 bg-white text-primary font-bold rounded-xl hover:bg-accent transition-colors">
                Schedule a Visit
              </button>
            </div>

            <div className="pt-4">
              <h4 className="font-display font-bold text-primary text-xl mb-6">Follow Our Journey</h4>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, url: 'https://web.facebook.com/profile.php?id=61578462770244' },
                  { icon: Twitter, url: 'https://x.com/here7539' },
                  { icon: Instagram, url: 'https://www.instagram.com/here_7539/' },
                  { icon: Linkedin, url: 'https://www.linkedin.com/in/here-for-hope-foundation-undefined-6627673b7/' }
                ].map((social, idx) => (
                  <a 
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-primary hover:bg-nature hover:text-white transition-all"
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50">
              <h2 className="text-3xl font-display font-bold text-primary mb-10">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature/20 focus:border-nature transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature/20 focus:border-nature transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                  <input 
                    type="text" 
                    placeholder="How can we help?"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature/20 focus:border-nature transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <textarea 
                    rows={6}
                    placeholder="Tell us more about your inquiry..."
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature/20 focus:border-nature transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full py-5 bg-nature hover:bg-primary text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-nature/30">
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-nature mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold text-primary">Kayonza, Rwanda</h3>
            <p className="text-slate-500">Interactive Map Coming Soon</p>
          </div>
        </div>
        <img 
          src="https://lh3.googleusercontent.com/d/1Hus_hWCShRml8QrBZ4CBTPG2aO2xxjgQ" 
          alt="Map" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
      </section>
    </div>
  );
}
