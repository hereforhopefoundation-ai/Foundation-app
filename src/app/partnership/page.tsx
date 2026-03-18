"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Globe, Users, Zap, Leaf, Sprout, Shield, Target, BookOpen, Compass, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollingGallery from '@/src/components/ScrollingGallery';

export default function Partnership() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-primary py-24 px-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12" />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-accent font-bold text-[10px] uppercase tracking-[0.4em] mb-8">
              <Globe size={14} /> Global Impact Network
            </div>
            <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-tight tracking-tighter">
              Earth Focus <br />
              <span className="text-accent italic font-serif font-light">Network</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-3xl font-light">
              To connect, empower, and equip changemakers working towards social, economic, and environmental impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold text-primary mb-8">The Home for Changemakers</h2>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                "Earth Focus Network is the home for changemakers. We believe that solving the planet’s most pressing challenges—from climate action to biodiversity loss—requires more than just passion; it requires connection."
              </p>
              <p className="text-lg text-slate-500 leading-relaxed mb-8">
                Our platform provides social and environmental impact leaders with the tools to succeed: access to funding opportunities, a portfolio directory to showcase their work, and a global community for mentorship and collaboration.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-nature text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary transition-all shadow-lg shadow-nature/20">
                  Join the Network
                </button>
                <button className="border border-slate-200 text-primary px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                  Learn More
                </button>
              </div>
            </motion.div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/earth-network/800/800" 
                  alt="Changemakers collaborating" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-xs">
                <div className="text-4xl font-display font-bold text-nature mb-2">500+</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Active Changemakers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Core Pillars</h2>
            <p className="text-slate-500 uppercase tracking-widest text-sm font-bold">Our Strategic Focus Areas</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { icon: Target, title: 'Climate Action', color: 'bg-blue-500' },
              { icon: Sprout, title: 'Food Systems & Agri-Innovations', color: 'bg-nature' },
              { icon: Zap, title: 'Energy Transition', color: 'bg-yellow-500' },
              { icon: Leaf, title: 'Environmental Practices', color: 'bg-emerald-500' },
              { icon: Shield, title: 'Biodiversity Protection', color: 'bg-orange-500' },
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center group hover:shadow-xl transition-all"
              >
                <div className={`w-16 h-16 ${pillar.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <pillar.icon size={32} />
                </div>
                <h3 className="font-display font-bold text-primary leading-tight">{pillar.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Benefits */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-display font-bold text-primary mb-6">Member Benefits</h2>
              <p className="text-slate-500 text-lg mb-8">
                Why join the Earth Focus Network? We provide the infrastructure for your impact to scale.
              </p>
              <div className="bg-nature/5 p-8 rounded-3xl border border-nature/10">
                <h4 className="font-bold text-nature mb-4">Ready to scale?</h4>
                <p className="text-sm text-slate-600 mb-6">Our algorithm-led connections ensure you meet the right partners at the right time.</p>
                <button className="flex items-center gap-2 text-nature font-bold hover:gap-3 transition-all">
                  Apply for Membership <ArrowRight size={18} />
                </button>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: Award, title: 'Opportunity Access', desc: 'Curated database of grants and fellowships.' },
                { icon: Compass, title: 'Smart Matching', desc: 'Algorithm/community-led connections with mission-aligned peers.' },
                { icon: Globe, title: 'Organizational Visibility', desc: 'A portfolio directory to showcase startups/NGOs.' },
                { icon: Users, title: 'Mentorship Pathways', desc: 'Structured access to both mentors and mentees across sectors.' },
                { icon: Zap, title: 'Capacity Building', desc: 'Weekly training and online courses for local community work.' },
                { icon: BookOpen, title: 'Knowledge Hub', desc: 'Documentation and resources on earth and sustainability.' },
              ].map((benefit, idx) => (
                <div key={idx} className="p-8 bg-white rounded-3xl border border-slate-100 hover:border-nature transition-colors group">
                  <benefit.icon className="text-nature mb-6 group-hover:scale-110 transition-transform" size={32} />
                  <h3 className="text-xl font-display font-bold text-primary mb-3">{benefit.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Member Engagement */}
      <section className="py-24 bg-primary text-white px-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-white rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-white rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Member Engagement</h2>
            <p className="text-white/60 uppercase tracking-widest text-sm font-bold">The In-Person & Virtual Vibe</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Trip 4 Impact', desc: 'Regional, immersive visits to local project sites.' },
              { title: 'Internal Advisory', desc: 'Peer-to-peer support for organizational challenges.' },
              { title: 'Local Meetups', desc: 'Grassroots, region-specific gatherings.' },
              { title: 'Monthly Onboarding', desc: 'Digital welcome sessions with key thematic presentations.' },
              { title: 'Annual Forum', desc: 'A flagship yearly event for the entire network.' },
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-accent text-primary rounded-xl flex items-center justify-center font-bold mb-6">
                  0{idx + 1}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambassador CTA Section */}
      <section className="py-24 px-6 bg-accent/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-nature/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl border border-accent/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 text-nature font-bold text-[10px] uppercase tracking-[0.3em] mb-6">
                  <Award size={14} /> Ambassador Program
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Become the Next <br/><span className="text-nature italic font-serif">Ambassador!</span></h2>
                <div className="space-y-4 mb-8">
                  <p className="text-xl font-bold text-slate-800 leading-tight">
                    Are you passionate about the Planet?
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Do you want to shape global conversations for more sustainable food systems and climate action?
                  </p>
                </div>
                <button className="bg-nature text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-nature/20 hover:bg-primary transition-all flex items-center gap-3 group">
                  Apply to Join <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-100"
              >
                <p className="text-slate-600 leading-relaxed italic mb-0">
                  "To promote Earth Focus Network in their Community of Practice across professional and grassroots networks, facilitate and co-design innovative activities, mobilize participation, create engaging content, and foster dialogue across regions. Their work directly supports community growth, knowledge exchange, and cross-regional collaboration."
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Gallery */}
      <ScrollingGallery />

      {/* Final CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-8 tracking-tight">
            Turn individual action into <br />
            <span className="text-nature italic font-serif">collective power.</span>
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            Join the Earth Focus Network today and connect with the tools, funding, and community you need to succeed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-nature text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-nature/30 hover:-translate-y-1 transition-all">
              Apply to Join
            </button>
            <button className="bg-primary text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-primary/30 hover:-translate-y-1 transition-all">
              View Directory
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
