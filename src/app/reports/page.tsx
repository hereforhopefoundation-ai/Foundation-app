"use client";
import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Calendar, ArrowRight, Shield, Clock } from 'lucide-react';

const reports = [
  {
    id: 'annual-report-24-25',
    title: "Annual Report 2024-2025",
    description: "A comprehensive overview of our foundation's impact, financial performance, and strategic growth over the 2024-2025 fiscal year.",
    date: "March 2025",
    type: "PDF",
    size: "5.4 MB",
    url: "https://drive.google.com/file/d/1iIATE4TX9_yrgGpdHxKoJ-K5p5LstEd4/view?usp=sharing"
  },
  {
    id: '1',
    title: "Umuganda Event Report 2024",
    description: "Detailed report on our 2024 community service initiatives, highlighting reforestation and local environmental restoration efforts.",
    date: "December 2024",
    type: "PDF",
    size: "4.2 MB",
    url: "https://drive.google.com/file/d/17ZJZSPRSFwFqXygUtMRYmdpMleGpxByI/view?usp=sharing"
  },
  {
    id: '2',
    title: "Early Childhood Climate Education",
    description: "Our curriculum and strategy for integrating climate awareness into early childhood development programs across Rwanda.",
    date: "January 2025",
    type: "PDF",
    size: "2.8 MB",
    url: "https://drive.google.com/file/d/1jVMldG2khRy1yH6MOYn2HRJZHm0zU7kF/view?usp=sharing"
  },
  {
    id: '3',
    title: "Community Outreach for Climate Education",
    description: "A summary of our grassroots mobilization efforts to educate communities on sustainable agricultural practices and climate resilience.",
    date: "March 2025",
    type: "PDF",
    size: "1.5 MB",
    url: "https://drive.google.com/file/d/1HWGjXnjO6BPCmaL2QSnMF-EZ_koV23hU/view?usp=sharing"
  },
  {
    id: '4',
    title: "Evaluation and Monitoring Presentation 2025",
    description: "A comprehensive presentation of our data-driven approach to monitoring project impact and evaluating long-term sustainability.",
    date: "June 2025",
    type: "PDF",
    size: "3.1 MB",
    url: "https://drive.google.com/file/d/1lvFH7kq2VYidM3JZY2UIewhtwafwqOBV/view?usp=sharing"
  },
  {
    id: '5',
    title: "Umuganda at UR-Rukara Campus 2025",
    description: "Special report on the collaborative community service event held at the University of Rwanda, Rukara Campus.",
    date: "August 2025",
    type: "PDF",
    size: "2.2 MB",
    url: "https://drive.google.com/file/d/1bOoQukypkVYeRYJtiHNjfeuSXG3QVgic/view?usp=sharing"
  }
];

export default function Reports() {
  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-primary py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute -top-24 -right-24 w-96 h-96 border-[40px] border-white rounded-full"></div>
          <div className="absolute bottom-12 left-12 w-48 h-48 border-[20px] border-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 text-accent font-bold text-[10px] uppercase tracking-[0.4em] mb-6">
              <Shield size={14} /> Transparency & Accountability
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-8 tracking-tighter leading-tight">
              Our Reports & <br />
              <span className="text-accent font-serif italic font-light">Publications</span>
            </h1>
            <p className="text-xl text-white/70 font-light leading-relaxed">
              We believe in radical transparency. Access our annual reports, financial statements, and impact studies to see how your support is driving change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar Info */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                <h3 className="text-xl font-display font-bold text-primary mb-6">Why Transparency Matters</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  At Here For Hope Foundation, we are committed to the highest standards of governance. Our reports provide a detailed look at our operations, ensuring every donor and partner knows exactly how their contributions are utilized.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-nature">
                    <Shield size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest">Audited Financials</span>
                  </div>
                  <div className="flex items-center gap-3 text-nature">
                    <Clock size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest">Real-time Impact Tracking</span>
                  </div>
                </div>
              </div>

              <div className="bg-nature p-8 rounded-[2.5rem] text-white shadow-2xl shadow-nature/20 relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-xl font-display font-bold mb-4">Need More Info?</h3>
                  <p className="text-white/80 text-sm mb-6">
                    If you require specific data or older publications, please contact our transparency office.
                  </p>
                  <button className="w-full py-4 bg-white text-nature rounded-2xl font-bold text-sm hover:bg-accent hover:text-primary transition-all flex items-center justify-center gap-2">
                    Contact Us <ArrowRight size={16} />
                  </button>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              </div>
            </div>

            {/* Main List */}
            <div className="lg:col-span-8 space-y-6">
              {reports.map((report, idx) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-[2.5rem] shadow-lg shadow-slate-200/50 border border-slate-100 group hover:border-nature transition-all duration-500"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-8">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-nature group-hover:bg-nature group-hover:text-white transition-colors duration-500 shrink-0">
                      <FileText size={32} />
                    </div>
                    
                    <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-[10px] font-bold text-nature uppercase tracking-widest bg-nature/10 px-3 py-1 rounded-full">
                          {report.type} • {report.size}
                        </span>
                        <div className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                          <Calendar size={12} />
                          {report.date}
                        </div>
                      </div>
                      <h3 className="text-2xl font-display font-bold text-primary mb-3 group-hover:text-nature transition-colors">
                        {report.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {report.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <a 
                        href={report.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-slate-50 hover:bg-nature text-slate-400 hover:text-white px-6 py-4 rounded-2xl font-bold transition-all group/btn"
                      >
                        <Download size={20} />
                        <span className="text-sm uppercase tracking-widest">Download</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Stay Updated */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 tracking-tighter">
              Stay Informed
            </h2>
            <p className="text-white/60 mb-12 max-w-xl mx-auto text-lg font-light">
              Subscribe to receive our latest publications and impact updates directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-grow px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-nature transition-colors"
              />
              <button className="px-10 py-5 bg-nature text-white rounded-2xl font-bold hover:bg-accent hover:text-primary transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
