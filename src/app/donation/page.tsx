"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShieldCheck, Globe, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const impactLevels = [
  { amount: '$25', impact: 'Plants 10 agro-forestry trees and supports a local farmer.' },
  { amount: '$100', impact: 'Trains 5 youth as Climate Champions in their community.' },
  { amount: '$500', impact: 'Establishes a productive garden in a primary school.' },
  { amount: '$1,000', impact: 'Restores 1 hectare of degraded land with native species.' },
];

export default function Donation() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb" 
            alt="Impact" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-nature/10 rounded-full flex items-center justify-center text-nature mx-auto mb-8"
          >
            <Heart size={40} fill="currentColor" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-primary mb-8">Invest in Hope</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Your support directly funds climate action in Rwanda. Every dollar helps us restore land, empower people, and build a resilient future.
          </p>
        </div>
      </section>

      {/* Donation Form & Impact */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100">
            <h2 className="text-3xl font-display font-bold text-primary mb-8">Choose Amount</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['$25', '$50', '$100', '$250', '$500', 'Custom'].map((amt) => (
                <button 
                  key={amt}
                  className="py-4 border-2 border-slate-100 rounded-2xl font-bold text-lg hover:border-nature hover:text-nature transition-all focus:bg-nature focus:text-white focus:border-nature"
                >
                  {amt}
                </button>
              ))}
            </div>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4 p-4 bg-accent/30 rounded-2xl">
                <input type="checkbox" className="w-5 h-5 accent-nature" />
                <span className="text-sm font-medium text-slate-700">Make this a monthly donation to sustain our impact.</span>
              </div>
              <button className="w-full py-5 bg-nature hover:bg-primary text-white font-bold text-xl rounded-2xl transition-all shadow-lg">
                Proceed to Payment
              </button>
            </div>

            <div className="flex items-center justify-center gap-8 text-slate-400">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck size={16} /> Secure Payment
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                <Globe size={16} /> Global Support
              </div>
            </div>
          </div>

          {/* Impact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-8">Where Your Money Goes</h2>
              <div className="space-y-6">
                {impactLevels.map((level, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100"
                  >
                    <div className="text-2xl font-display font-extrabold text-nature shrink-0">{level.amount}</div>
                    <p className="text-slate-600 font-medium">{level.impact}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-primary rounded-[2.5rem] text-white">
              <h3 className="text-2xl font-display font-bold mb-6">Transparency Matters</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                We are committed to accountability. 71.4% of our revenue goes directly to program services, ensuring your donation makes a real difference on the ground.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-accent font-bold hover:gap-3 transition-all">
                View our Impact Report <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Logos Placeholder */}
      <section className="py-24 px-6 text-center">
        <h3 className="text-sm uppercase tracking-[0.3em] font-bold text-slate-400 mb-12">Trusted by Partners</h3>
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
          <div className="font-display font-bold text-2xl">GERMAN COOPERATION</div>
          <div className="font-display font-bold text-2xl">MINALOC</div>
          <div className="font-display font-bold text-2xl">RDF GABIRO</div>
          <div className="font-display font-bold text-2xl">UR RUKARA</div>
        </div>
      </section>
    </div>
  );
}
