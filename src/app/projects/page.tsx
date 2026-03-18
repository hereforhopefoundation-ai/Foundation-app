"use client";
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TreeDeciduous, Sprout, Recycle, Users, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const projects = [
  {
    id: 'climate-justice-prison',
    title: 'Advancing Climate Justice in Rwanda',
    category: 'Climate Justice & Reintegration',
    status: 'Upcoming',
    icon: Users,
    image: 'https://lh3.googleusercontent.com/d/1gqz08NTCEfByjkTbG-19bbFaDCNcf5Rz',
    description: 'A pioneering initiative delivering agroforestry training, formal certification, and green job placement for incarcerated populations in Rwamagana, Nyagatare, and Kirehe.',
    stats: '20,000 Lives'
  },
  {
    id: 'tree-planting',
    title: 'Massive Reforestation',
    category: 'Ecosystem Restoration',
    status: 'Active',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA',
    description: 'Restoring degraded landscapes across Kayonza, Bugesera, and Gatsibo districts. Our community-led approach ensures long-term survival of every sapling planted.',
    stats: '139.8K Trees'
  },
  {
    id: 'climate-smart-agri',
    title: 'Climate Resilient Farming',
    category: 'Food Security',
    status: 'Active',
    icon: Sprout,
    image: 'https://lh3.googleusercontent.com/d/1f3GrmxDPO6cihQUu_vr9aUEDq3JA1tM_',
    description: 'Collaborating with German Cooperation to empower 20 at-risk families in Kayonza and Rwamagana with climate education and high-yield agricultural supplies.',
    stats: '100% Yield'
  },
  {
    id: 'early-childhood-climate',
    title: 'Early Childhood Climate Education',
    category: 'Climate Education',
    status: 'Finished',
    icon: Sprout,
    image: 'https://lh3.googleusercontent.com/d/1f8Unkx4rzLjyWyq8oMupfCptr34y4EVQ',
    description: 'Sowing seeds of environmental stewardship in the youngest members of the Mukarange community through hands-on learning and tree planting.',
    stats: '430 Trees'
  },
  {
    id: 'empowerment',
    title: 'Green Agro-preneurship',
    category: 'Economic Empowerment',
    status: 'Active',
    icon: Users,
    image: 'https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb',
    description: 'Equipping youth and women in Gatsibo and Kayonza with business skills and capital. Currently, 20 youth have been trained, with a goal of 300 by 2029.',
    stats: '300 Target'
  },
  {
    id: 'eucalyptus-livelihoods',
    title: 'Green East DEL Project',
    category: 'Climate-Smart Forestry',
    status: 'Upcoming',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1J_5nogAg18b205uHTwIXMybs5_dPIHEk',
    description: 'A comprehensive initiative to plant 100 million Eucalyptus trees, restoring land and creating sustainable economic opportunities through essential oil extraction.',
    stats: '100M Trees'
  },
  {
    id: 'coffee-value-chain',
    title: 'Gatsibo-Kirehe Coffee Value Chain',
    category: 'Sustainable Agriculture',
    status: 'Active',
    icon: Sprout,
    image: 'https://lh3.googleusercontent.com/d/1ADr-dF4IGXxgiTCS-FPmGP31f8a6uRaN',
    description: 'Transforming coffee production in Gatsibo and Kirehe through 3 million high-yielding seedlings and full EUDR-compliant traceability systems.',
    stats: '3M Seedlings'
  },
  {
    id: 'rdf-ctc-partnership',
    title: 'RDF CTC Reforestation Partnership',
    category: 'Ecosystem Restoration',
    status: 'Finished',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1Du42dxvHFtTWDPq3DpRzLZeMwxD59UVH',
    description: 'A strategic partnership with the RDF Combat Training Centre (CTC) in Gabiro, Gatsibo. We delivered 12,000 diverse tree seedlings to support large-scale afforestation and reforestation efforts.',
    stats: '12,000 Seeds'
  },
  {
    id: 'ur-campus-partnership',
    title: 'UR Campus Green Partnership',
    category: 'Ecosystem Restoration',
    status: 'Finished',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1TknFuMMHqea2yDeqUzNDRBA3ZLbAg-fJ',
    description: 'A successful collaboration with the University of Rwanda - Rukara Campus under the "Igiti Cyange, Umurage Wange" campaign, donating 6,800 diverse tree seedlings.',
    stats: '6,800 Trees'
  }
];

export default function Projects() {
  const [activeStatus, setActiveStatus] = React.useState('All');
  const [activeCategory, setActiveCategory] = React.useState('All');

  const statusFilters = ['All', 'Active', 'Finished', 'Upcoming'];
  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = projects.filter(p => {
    const statusMatch = activeStatus === 'All' || p.status === activeStatus;
    const categoryMatch = activeCategory === 'All' || p.category === activeCategory;
    return statusMatch && categoryMatch;
  });

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-primary py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold mb-6"
          >
            Our Impact Projects
          </motion.h1>
          <p className="text-xl text-white/70">
            Direct activities that restore the land, empower people, and build resilient futures in Rwanda.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pt-12 px-6 space-y-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-6">
            {/* Status Filters */}
            <div className="flex flex-wrap justify-center gap-3">
              <span className="w-full text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Filter by Status</span>
              {statusFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveStatus(filter)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeStatus === filter
                      ? 'bg-nature text-white shadow-lg scale-105'
                      : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3">
              <span className="w-full text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Filter by Category</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white shadow-lg scale-105'
                      : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ 
                  y: -12,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                transition={{ 
                  duration: 0.6, 
                  delay: (idx % 2) * 0.1,
                  ease: "easeOut"
                }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all"
              >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-6 left-6 flex gap-2">
                  <div className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-primary font-bold text-xs uppercase tracking-widest">
                    {project.category}
                  </div>
                  <div className={`px-4 py-1.5 backdrop-blur-md rounded-full font-bold text-xs uppercase tracking-widest ${
                    project.status === 'Active' ? 'bg-nature/90 text-white' :
                    project.status === 'Finished' ? 'bg-slate-800/90 text-white' :
                    'bg-accent/90 text-primary'
                  }`}>
                    {project.status}
                  </div>
                </div>
              </div>
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-nature/10 rounded-2xl flex items-center justify-center text-nature">
                    <project.icon size={28} />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-display font-bold text-primary">{project.stats}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-400">Impact Metric</div>
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-4">{project.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {project.description}
                </p>
                <Link 
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-2 font-bold text-nature hover:gap-3 transition-all"
                >
                  View Project Details <ArrowUpRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Success Story Teaser */}
      <section className="py-24 bg-accent/20 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] overflow-hidden shadow-xl flex flex-col md:flex-row">
          <div className="md:w-2/5">
            <img 
              src="https://lh3.googleusercontent.com/d/1_4fVfAbFPXl6EhYiDEQXUhzUboMR4HQe" 
              alt="Success Story" 
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </div>
          <div className="md:w-3/5 p-12 md:p-20">
            <span className="text-nature font-bold uppercase tracking-widest text-xs mb-4 block">Success Story</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6 italic">"From Hunger to Harvest"</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Gakuru Francois struggled with climate change for years. Through H4H's training in Climate-Smart Agriculture, he adopted resilient techniques and transitioned from food insecurity to year-round sustenance.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200" />
              <div>
                <div className="font-bold text-primary">Gakuru Francois</div>
                <div className="text-sm text-slate-500">Beneficiary, Kayonza District</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
