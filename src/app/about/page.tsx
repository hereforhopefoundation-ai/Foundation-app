"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Eye, History, Award, ArrowRight, Quote, TrendingUp, PieChart as PieIcon, FileText, AlertCircle, Play, X } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import ScrollingGallery from '@/src/components/ScrollingGallery';

const growthData = [
  { year: '2024', trees: 27000, communities: 3 },
  { year: '2025', trees: 105000, communities: 8 },
  { year: '2026', trees: 250000, communities: 15 },
  { year: '2027', trees: 600000, communities: 28 },
  { year: '2028', trees: 1500000, communities: 45 },
];

const incomeData = [
  { name: 'Grants', value: 20000000, color: '#2e7d32' },
  { name: 'Crowdfunding', value: 5000000, color: '#F27D26' },
  { name: 'Individual', value: 2800000, color: '#15803d' },
  { name: 'Opening Balance', value: 2400000, color: '#94a3b8' },
];

const expenseData = [
  { name: 'Project Implementation', value: 21000000, color: '#2e7d32' },
  { name: 'Operations & Admin', value: 9200000, color: '#94a3b8' },
];

const projectBreakdown = [
  { name: 'Afforestation', value: 6000000 },
  { name: 'Nurseries', value: 5600000 },
  { name: 'Campus Greening', value: 4200000 },
  { name: 'School Greening', value: 3000000 },
  { name: 'Community Engagement', value: 2200000 },
];

export default function About() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="pt-24 bg-white">
      {/* Header - Split Layout Style */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-8">
              <span className="w-12 h-[1px] bg-primary/30"></span>
              Our Story
            </div>
            <h1 className="text-6xl md:text-9xl font-display font-extrabold text-primary leading-[0.85] mb-8 tracking-tighter">
              Restoring <br />
              <span className="text-nature italic font-serif font-light">Nature's</span> <br />
              Balance.
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed mb-12 font-light">
              A community-led movement dedicated to restoring Rwanda's landscapes and building climate-resilient futures through innovation and empowerment.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-12 mb-12">
              <div className="flex items-center gap-12">
                <div>
                  <div className="text-4xl font-display font-bold text-primary">160K+</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-1">Trees Planted</div>
                </div>
                <div className="w-[1px] h-12 bg-slate-200"></div>
                <div>
                  <div className="text-4xl font-display font-bold text-primary">15+</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-1">Communities</div>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center gap-3 text-nature font-bold hover:text-primary transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-nature/10 flex items-center justify-center group-hover:bg-nature group-hover:text-white transition-all shadow-lg shadow-nature/10">
                  <Play size={20} fill="currentColor" />
                </div>
                <span className="text-sm uppercase tracking-widest">Watch Our Story</span>
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <div 
              className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10 group cursor-pointer"
              onClick={() => setShowVideo(true)}
            >
              <img 
                src="https://lh3.googleusercontent.com/d/1do9OuPUiSR4IsbvLQtVIMG8u7paQP0yS" 
                alt="Lush Rwandan Landscape" 
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 shadow-2xl"
                >
                  <Play size={40} fill="currentColor" />
                </motion.div>
              </div>
              <div className="absolute bottom-12 left-12 right-12 text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                <p className="text-[10px] uppercase tracking-[0.4em] font-bold mb-2 text-accent">Featured Interview</p>
                <h3 className="text-3xl font-display font-bold">Who We Are</h3>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent/20 rounded-full blur-[100px] -z-0"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -z-0"></div>
            <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 writing-mode-vertical text-[10px] uppercase tracking-[0.6em] text-slate-300 font-bold hidden lg:block opacity-50">
              ESTABLISHED 2024 • RWANDA • AFRICA
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <button 
              onClick={() => setShowVideo(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            >
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black"
            >
              <iframe 
                src="https://www.youtube.com/embed/nc5hGNmavy4?start=27" 
                title="About Here For Hope Foundation"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Founder's Note - Editorial Style */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-10">
            <Quote size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif italic text-primary mb-10 leading-tight">
            "We don't just plant trees; we plant hope, resilience, and a legacy for the generations that follow."
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-12 h-[1px] bg-slate-200 mb-6"></div>
            <div className="font-display font-bold text-primary uppercase tracking-widest text-sm">The Here For Hope Team</div>
            <div className="text-slate-400 text-xs mt-1 uppercase tracking-widest">Community Leaders</div>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Bento Style */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Mission Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="lg:col-span-7 bg-primary rounded-[3rem] p-16 text-white relative overflow-hidden group shadow-2xl shadow-primary/20"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-accent mb-12 backdrop-blur-md">
                  <Target size={32} />
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-bold mb-4">Our Purpose</div>
                <h2 className="text-5xl font-display font-bold mb-8 tracking-tight">Our Mission</h2>
                <p className="text-xl text-white/80 leading-relaxed max-w-xl font-light">
                  To drive systemic change by restoring degraded ecosystems, promoting climate-smart agriculture, and equipping youth and women with the tools to lead a sustainable green economy.
                </p>
              </div>
              {/* Abstract background shape */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-[120px] group-hover:bg-white/10 transition-colors duration-700"></div>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="lg:col-span-5 bg-white rounded-[3rem] p-16 relative overflow-hidden group border border-slate-100 shadow-xl shadow-slate-200/50"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-12">
                  <Eye size={32} />
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">The Future</div>
                <h2 className="text-5xl font-display font-bold text-primary mb-8 tracking-tight">Our Vision</h2>
                <p className="text-lg text-slate-600 leading-relaxed font-light">
                  A thriving Rwanda where resilient communities live in perfect harmony with nature, powered by sustainable innovation and shared prosperity.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Data - Technical Dashboard Style */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
            <div className="lg:col-span-1">
              <div className="text-nature font-bold text-xs uppercase tracking-[0.3em] mb-6">Impact Metrics</div>
              <h2 className="text-5xl font-display font-extrabold text-primary mb-8 leading-tight">
                Data-Driven <br />
                <span className="text-nature font-serif italic font-light">Restoration</span>
              </h2>
              <p className="text-slate-600 mb-10 leading-relaxed">
                We track every seedling and every community milestone to ensure transparency and long-term ecological success.
              </p>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                  <span className="text-sm font-bold text-primary uppercase tracking-widest">Survival Rate</span>
                  <span className="text-2xl font-display font-bold text-nature">92%</span>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                  <span className="text-sm font-bold text-primary uppercase tracking-widest">Youth Involved</span>
                  <span className="text-2xl font-display font-bold text-nature">4,200+</span>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                  <span className="text-sm font-bold text-primary uppercase tracking-widest">Carbon Offset</span>
                  <span className="text-2xl font-display font-bold text-nature">12k Tons</span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
              <div className="flex items-center justify-between mb-8 px-4">
                <h4 className="font-display font-bold text-primary uppercase tracking-widest text-xs">Growth Projection (Trees Planted)</h4>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Actual</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-nature"></div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Projected</span>
                  </div>
                </div>
              </div>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData}>
                    <defs>
                      <linearGradient id="colorTrees" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2e7d32" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }}
                      tickFormatter={(value) => `${value / 1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '16px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        padding: '12px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="trees" 
                      stroke="#2e7d32" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorTrees)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Transparency Section */}
      <section className="py-32 px-6 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="text-nature font-bold text-[10px] uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                <TrendingUp size={14} /> Financial Transparency
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-extrabold text-primary leading-tight tracking-tighter">
                Fiscal Year 2025 <br />
                <span className="text-nature font-serif italic font-light">Financial Summary</span>
              </h2>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4 max-w-sm">
              <div className="text-accent mt-1">
                <AlertCircle size={24} />
              </div>
              <div>
                <div className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Notice</div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  The comprehensive 2025 Financial Audited Report will be available for public review by <span className="font-bold text-nature">April 01, 2026</span>.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Total Funds Card */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-2">Total Funds Available</div>
              <div className="text-5xl font-display font-bold text-primary mb-4">30.2M <span className="text-lg font-light text-slate-400">RWF</span></div>
              <div className="flex items-center gap-2 text-nature font-bold text-sm">
                <TrendingUp size={16} />
                <span>+83% Growth YoY</span>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-50 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-medium">Opening Balance</span>
                  <span className="text-sm font-bold text-primary">2.4M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-medium">New Income</span>
                  <span className="text-sm font-bold text-primary">27.8M</span>
                </div>
              </div>
            </div>

            {/* Income Distribution Chart */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-nature/10 text-nature rounded-lg">
                    <PieIcon size={18} />
                  </div>
                  <h4 className="font-display font-bold text-primary uppercase tracking-widest text-xs">Income Distribution</h4>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={incomeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {incomeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {incomeData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-xs font-medium text-slate-600">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold text-primary">
                        {((item.value / 30200000) * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Expense Breakdown */}
            <div className="lg:col-span-7 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="flex items-center gap-3 mb-10">
                <div className="p-2 bg-accent/10 text-accent rounded-lg">
                  <FileText size={18} />
                </div>
                <h4 className="font-display font-bold text-primary uppercase tracking-widest text-xs">Expenditure Statement</h4>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={projectBreakdown} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      width={150}
                      tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }}
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Bar dataKey="value" fill="#2e7d32" radius={[0, 10, 10, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Project Implementation</div>
                  <div className="text-2xl font-display font-bold text-primary">69.5%</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Operational Efficiency</div>
                  <div className="text-2xl font-display font-bold text-primary">30.5%</div>
                </div>
              </div>
            </div>

            {/* In-Kind Support */}
            <div className="lg:col-span-5 bg-primary p-12 rounded-[3rem] text-white relative overflow-hidden shadow-2xl shadow-primary/20">
              <div className="relative z-10">
                <div className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-bold mb-4">Non-Cash Support</div>
                <h3 className="text-4xl font-display font-bold mb-8">In-Kind <br />Contributions</h3>
                <div className="text-5xl font-display font-bold text-accent mb-8">3.0M <span className="text-lg font-light text-white/50">RWF</span></div>
                <ul className="space-y-6">
                  {[
                    { label: 'Volunteer Labor', desc: 'Nursery establishment & maintenance' },
                    { label: 'Admin Support', desc: 'Pro-bono professional services' },
                    { label: 'Educational Materials', desc: 'Free printing & design services' }
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></div>
                      <div>
                        <div className="text-sm font-bold text-white">{item.label}</div>
                        <div className="text-xs text-white/60">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mb-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* History / Journey - Refined Timeline */}
      <section className="py-32 bg-slate-50 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            <div className="lg:w-1/2 sticky top-32">
              <div className="inline-block px-5 py-2 bg-nature/10 text-nature rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
                The Timeline
              </div>
              <h2 className="text-6xl font-display font-extrabold text-primary mb-8 leading-[0.9] tracking-tighter">
                From Local Roots to <br />
                <span className="text-nature font-serif italic font-light">Regional Impact</span>
              </h2>
              <p className="text-xl text-slate-600 mb-12 max-w-md font-light">
                We started with a simple belief: that restoring the earth is the most direct path to community prosperity.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                  <div className="text-5xl font-display font-bold text-primary mb-2">2024</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Foundation Year</div>
                </div>
                <div className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                  <div className="text-5xl font-display font-bold text-primary mb-2">2026</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Strategic Expansion</div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 space-y-24">
              {[
                {
                  year: '2024',
                  title: 'The Genesis',
                  desc: 'Launched in Kayonza with a pilot project of 27,000 trees. We established our community-first model and secured our first local partnerships.',
                  img: 'https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA'
                },
                {
                  year: '2025',
                  title: 'Rapid Acceleration',
                  desc: 'Scaled operations to Bugesera and Gatsibo. Surpassed 100,000 trees planted and introduced our first circular economy waste-to-fertilizer initiative.',
                  img: 'https://lh3.googleusercontent.com/d/1E-dgr7FjMuBcuXBMZb5daQv88esKnFqW'
                },
                {
                  year: '2026 & Beyond',
                  title: 'The Green East Deal',
                  desc: 'Executing our 5-year roadmap to plant 100 million trees and empower 3 million lives through sustainable agri-business.',
                  img: 'https://lh3.googleusercontent.com/d/1QL7ZMwtfxz5G2Pr0jGu3Hlsb_5ATRzZd'
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative pl-16 border-l-[1px] border-slate-200"
                >
                  <div className="absolute -left-[5px] top-0 w-[10px] h-[10px] rounded-full bg-primary ring-[6px] ring-white" />
                  <div className="text-nature font-bold text-xs uppercase tracking-[0.3em] mb-4">{item.year}</div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-6 tracking-tight">{item.title}</h4>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8 font-light">{item.desc}</p>
                  <div className="rounded-[2.5rem] overflow-hidden aspect-video shadow-2xl shadow-slate-200">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Gallery */}
      <div className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">Gallery</div>
          <h2 className="text-5xl font-display font-extrabold text-primary tracking-tighter">Moments of Change</h2>
        </div>
        <ScrollingGallery />
      </div>

      {/* Values - Detailed Grid */}
      <section className="py-32 px-6 bg-primary text-white overflow-hidden relative">
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] border-[60px] border-white rounded-full"></div>
          <div className="absolute bottom-40 right-20 w-96 h-96 border-[30px] border-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <div className="text-accent font-bold text-[10px] uppercase tracking-[0.4em] mb-6">Our DNA</div>
            <h2 className="text-6xl font-display font-extrabold mb-8 tracking-tighter">Our Core Values</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-xl font-light">
              The principles that guide our daily work and strategic decisions as we build a greener future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Accountability', desc: 'Committed to transparency and efficient resource utilization.' },
              { title: 'Inclusivity', desc: 'Focusing on youth and women as key drivers of change.' },
              { title: 'Innovation', desc: 'Promoting agri-business and circular economy solutions.' },
              { title: 'Sustainability', desc: 'Ensuring long-term impact for both people and planet.' },
            ].map((value, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -10 }}
                className="p-12 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary mb-10 shadow-2xl shadow-accent/20">
                  <Award size={32} />
                </div>
                <h4 className="text-2xl font-display font-bold mb-6 tracking-tight">{value.title}</h4>
                <p className="text-white/60 leading-relaxed font-light">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto bg-nature rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-nature/20">
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/5 rounded-full -mr-20 -mb-20 blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-8 tracking-tighter leading-tight">
              Ready to grow <br />
              with us?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-xl mx-auto font-light">
              Join our community of climate champions and help us restore Rwanda's landscapes, one tree at a time.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-nature rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-3"
              >
                Get Involved <ArrowRight size={20} />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all"
              >
                Our Projects
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
