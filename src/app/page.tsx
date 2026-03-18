"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, TreeDeciduous, Users, Sprout, Recycle, ChevronLeft, ChevronRight, Play, Check, Calendar } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/src/lib/utils';
import ScrollingGallery from '@/src/components/ScrollingGallery';

const slides = [
  {
    image: 'https://lh3.googleusercontent.com/d/16Ka3JzUO-xiDm-po-A3OBV_pvSBQp-FQ',
    tag: 'Success Story',
    title: 'SCHOOL MEAL AND GREENING ENHANCEMENT',
    desc: 'How a simple keyhole garden transformed Immaculate\'s family health and future.'
  },
  {
    image: 'https://lh3.googleusercontent.com/d/1k2fAB728v4tnugUPUzg-mouLnBFsHfof',
    tag: 'Cultural Integration',
    title: 'Culture, Entertainment & Climate',
    desc: 'Integrating cultural expression and entertainment to foster deep climate awareness and community action.'
  },
  {
    image: 'https://lh3.googleusercontent.com/d/17LzLy_syNFqBFR1T8FHmDl5VTjjBxvGK',
    tag: 'Our Mission',
    title: 'Building a Sustainable Future Together',
    desc: 'Empowering communities through innovative solutions in agriculture, nutrition, and environmental conservation.'
  },
  {
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auhref=format&fit=crop&q=80&w=1920&h=1080',
    tag: 'Food Systems',
    title: 'Resilient Food Systems for Africa',
    desc: 'Building sustainable and equitable food systems that nourish communities and protect our planet.'
  },
  {
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auhref=format&fit=crop&q=80&w=1920&h=1080',
    tag: 'Plant Based Foods',
    title: 'The Power of Plant-Based Nutrition',
    desc: 'Promoting diverse, locally-sourced plant-based diets to improve health and reduce environmental impact.'
  },
  {
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auhref=format&fit=crop&q=80&w=1920&h=1080',
    tag: 'Tree Planting',
    title: 'Restoring Landscapes, One Tree at a Time',
    desc: 'Massive reforestation efforts to combat climate change and restore biodiversity in Rwanda\'s Eastern Province.'
  },
  {
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auhref=format&fit=crop&q=80&w=1920&h=1080',
    tag: 'Wildlife Conservation',
    title: 'Protecting Africa\'s Rich Biodiversity',
    desc: 'Ensuring a future where wildlife and humans thrive together in balanced, protected ecosystems.'
  }
];

const stats = [
  { label: 'Trees Planted', value: '160K+', icon: TreeDeciduous },
  { label: 'Beneficiaries', value: '27,000+', icon: Users },
  { label: 'Climate Champions', value: '300 Target', icon: Sprout },
  { label: 'Districts Covered', value: '3', icon: Recycle },
];

const newsUpdates = [
  {
    id: 17,
    image: 'https://lh3.googleusercontent.com/d/1_4fVfAbFPXl6EhYiDEQXUhzUboMR4HQe',
    title: "Green Gold: How Agroforestry Transformed Gakuru Francois's Farm",
    date: 'March 12, 2026',
    excerpt: 'For Gakuru Francois, a smallholder farmer in Rwanda\'s Eastern Province, the introduction of agroforestry practices was a turning point.',
    objectPosition: 'object-top'
  },
  {
    id: 7,
    image: 'https://lh3.googleusercontent.com/d/1eIVzjhAyEd0KiobadVEOBV7FJUwZUc9j',
    title: 'ALU and Here For Hope Foundation Forge Strategic Partnership to Cultivate Next Generation of Climate Leaders',
    date: 'March 8, 2026',
    excerpt: 'A significant step towards integrating academic leadership with grassroots environmental action, solidifying a new strategic partnership for the 2026-2027 period.'
  },
  {
    id: 9,
    image: 'https://lh3.googleusercontent.com/d/1q1oSgs6eLwhqTGlr-qmHKzCmzh67IcNs',
    title: 'Faith & Environment: 1,000 Trees for Rwamagana Mosques',
    date: 'February 15, 2026',
    excerpt: 'In a landmark initiative uniting spiritual leadership with environmental stewardship, the foundation donated 1,000 tree seedlings to two mosques in Rwamagana.'
  },
  {
    id: 10,
    image: 'https://lh3.googleusercontent.com/d/1o0V6JEZT-OCctqmLn0r9mKTrK0YDS5Hn',
    title: 'Proud Moment: Here For Hope Foundation Featured on Rwanda Broadcasting Agency (RBA)',
    date: 'May 12, 2025',
    excerpt: 'Our team had the honour of being featured on RBA to discuss our mission of driving environmental protection through climate action and youth engagement.'
  },
  {
    id: 2,
    image: 'https://lh3.googleusercontent.com/d/16Ka3JzUO-xiDm-po-A3OBV_pvSBQp-FQ',
    title: '"My Children Are Healthy Now": How a Keyhole Garden Changed Everything for Immaculate',
    date: 'March 10, 2026',
    excerpt: 'The sun is warm on her back as Immaculate kneels beside the stone wall of her keyhole garden, gently twisting a ripe tomato from its vine.'
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="flex flex-col">
      {/* Hero Section with Carousel */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <img
              src={slides[currentSlide].image}
              alt="Nature in Rwanda"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/50" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-nature/20 backdrop-blur-md border border-nature/30 rounded-full text-nature-light font-bold text-sm tracking-wider uppercase mb-6">
                {slides[currentSlide].tag}
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold mb-8 leading-[1.1]">
                {slides[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                {slides[currentSlide].desc}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/projects"
                  className="w-full sm:w-auto bg-nature hover:bg-primary text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-105"
                >
                  Our Projects
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/donation"
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
                >
                  Support Our Mission
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 px-4 md:px-10 flex justify-between pointer-events-none">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 transition-all pointer-events-auto active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 transition-all pointer-events-auto active:scale-90"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Carousel Dots */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === idx ? 'bg-nature w-8' : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-6 h-10 border-2 border-white/10 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/30 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Story Behind Section (Image 4) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/d/1do9OuPUiSR4IsbvLQtVIMG8u7paQP0yS"
                alt="Planting seeds"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-2/3 h-2/3 rounded-3xl overflow-hidden shadow-2xl z-20 border-8 border-white hidden md:block">
              <img
                src="https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA"
                alt="Green leaves"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 leading-tight">
              The Story Behind Of Our Movement
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Born from a deep commitment to Rwanda's landscape, our movement began in Kayonza with a simple goal: to prove that environmental restoration and community prosperity go hand-in-hand. Today, we are scaling that vision across the Eastern Province.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-10">
              {['Education', 'Campaign', 'Environmental', 'Advocation'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-2 h-0.5 bg-nature" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-8">
              <Link
                href="/about"
                className="bg-nature hover:bg-primary text-white px-8 py-4 rounded-lg font-bold transition-all"
              >
                READ MORE
              </Link>
              <button className="flex items-center gap-3 group">
                <div className="w-14 h-14 rounded-full bg-nature flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Play size={24} fill="currentColor" />
                </div>
                <span className="font-bold text-primary">Watch Video</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Action Section (Image 3) */}
      <section className="flex flex-col lg:flex-row min-h-[600px]">
        <div className="lg:w-1/2 bg-primary text-white p-12 md:p-24 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auhref=format&fit=crop&q=80&w=1000" alt="pattern" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-nature mb-8 leading-tight">
              We Take Action. To Make Better Changes
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed">
              We don't just advocate; we execute. From the soil of Kayonza to the hills of Gatsibo, our field teams work daily to implement sustainable solutions that protect our planet and provide for our people.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: TreeDeciduous, label: 'Trees Plant', value: '160K+' },
                { icon: Users, label: 'Case Solved', value: '750+' },
                { icon: Sprout, label: 'Young Volunteer', value: '750+' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center md:items-start">
                  <item.icon size={48} className="text-nature mb-4" />
                  <div className="text-3xl font-display font-bold mb-1">{item.value}</div>
                  <div className="text-sm text-white/50 uppercase tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 relative min-h-[400px]">
          <img
            src="https://lh3.googleusercontent.com/d/1E-dgr7FjMuBcuXBMZb5daQv88esKnFqW"
            alt="Planting Action"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Featured Upcoming Project Section */}
      <section className="py-24 px-6 bg-accent/10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-accent/20">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 relative min-h-[400px]">
                <img 
                  src="https://lh3.googleusercontent.com/d/1gqz08NTCEfByjkTbG-19bbFaDCNcf5Rz" 
                  alt="Climate Justice Project" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-8 left-8 bg-nature text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest shadow-lg">
                  Upcoming Project
                </div>
              </div>
              <div className="lg:w-1/2 p-12 md:p-20">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 leading-tight">
                  Advancing Climate Justice in Rwanda
                </h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                  What if the most powerful climate solution in Rwanda is already locked inside three prison walls? We are transforming lives behind bars through agroforestry and green jobs.
                </p>
                
                <div className="grid grid-cols-2 gap-8 mb-12">
                  {[
                    { label: 'Land to be Restored', value: '20 HA' },
                    { label: 'Trees to be Planted', value: '13,000' },
                    { label: 'Lives Impacted', value: '20,000' },
                    { label: 'Grant Requested', value: '15M FRW' },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="text-3xl font-display font-bold text-nature mb-1">{item.value}</div>
                      <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">{item.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    href="/projects/climate-justice-prison"
                    className="bg-primary text-white px-8 py-4 rounded-full font-bold text-center hover:bg-nature transition-all"
                  >
                    Learn More
                  </Link>
                  <Link 
                    href="/partnership"
                    className="border-2 border-primary text-primary px-8 py-4 rounded-full font-bold text-center hover:bg-primary hover:text-white transition-all"
                  >
                    Partner With Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section (Existing but updated colors) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-center group hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-nature/10 rounded-2xl flex items-center justify-center text-nature mx-auto mb-6 group-hover:bg-nature group-hover:text-white transition-colors">
                  <stat.icon size={28} />
                </div>
                <h3 className="text-4xl font-display font-extrabold text-primary mb-2">{stat.value}</h3>
                <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Section (Image 2) */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb"
            alt="Volunteers"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h2 className="text-5xl md:text-6xl font-display font-bold text-nature mb-8">
            Become Our Volunteer
          </h2>
          <p className="text-xl text-white/80 mb-12 leading-relaxed">
            Join a network of dedicated change-makers. Whether you're a local resident or a global supporter, your hands and heart can help us plant the seeds of a greener, more resilient Rwanda.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-nature hover:bg-white hover:text-primary text-white px-10 py-5 rounded-lg font-bold text-lg transition-all"
          >
            JOIN VOLUNTEER
          </Link>
        </div>
      </section>

      {/* News & Update Section (Image 1) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl font-display font-bold text-primary mb-6">News & Update</h2>
              <p className="text-lg text-slate-500 leading-relaxed">
                Stay informed about our progress on the ground. From policy shifts to community milestones, we share the stories that define our journey toward climate justice.
              </p>
            </div>
            <Link
              href="/blog"
              className="bg-nature hover:bg-primary text-white px-10 py-4 rounded-lg font-bold transition-all shrink-0"
            >
              READ MORE
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {newsUpdates.map((news) => (
              <div key={news.id} className="flex flex-col md:flex-row gap-8 group">
                <div className="md:w-1/2 h-64 rounded-2xl overflow-hidden shrink-0">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className={cn(
                      "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
                      (news as any).objectPosition || "object-center"
                    )}
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                    <Calendar size={16} />
                    <span>{news.date}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-primary mb-4 group-hover:text-nature transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-slate-500 mb-6 line-clamp-2">
                    {news.excerpt}
                  </p>
                  <Link href={`/blog/${news.id}`} className="flex items-center gap-2 font-bold text-nature uppercase tracking-widest text-xs group-hover:gap-4 transition-all">
                    READ MORE <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voices of Impact Section */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">Voices of Impact</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Direct glimpses into the lives and landscapes we are transforming together.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                url: 'https://lh3.googleusercontent.com/d/1_4fVfAbFPXl6EhYiDEQXUhzUboMR4HQe',
                title: 'Gakuru Francois',
                desc: 'A thriving ecosystem built through agroforestry.',
                objectPosition: 'object-top'
              },
              {
                url: 'https://lh3.googleusercontent.com/d/1KOo-PlKTPhGmX2yT0ga5jiO4MNhA3IRv',
                title: 'Media Advocacy',
                desc: 'Sharing our vision for a greener Rwanda on RBA.'
              },
              {
                url: 'https://lh3.googleusercontent.com/d/1HTLhdbsYHABCvZlfsjgUHXQm_02o2jZK',
                title: 'Youth in Action',
                desc: 'Restoring Rwanda, one tree at a time during Umuganda.'
              },
              {
                url: 'https://lh3.googleusercontent.com/d/1Guh3BnaTm3bTViEXyxk0BMwUkEOhQ32c',
                title: 'Community Spirit',
                desc: 'A legacy of green for those who follow.'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-3xl overflow-hidden shadow-lg aspect-[4/5]"
              >
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className={cn(
                    "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                    (item as any).objectPosition || "object-center"
                  )}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                  <h3 className="text-white text-2xl font-display font-bold mb-2">{item.title}</h3>
                  <p className="text-white/70">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling Gallery */}
      <ScrollingGallery />

      {/* Future Vision CTA */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-nature/10 skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">The Green East Deal 2025–2030</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
            Our ambitious roadmap to scale impact 100-fold. We aim to restore 25,000+ hectares and plant 100 million trees over the next five years.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[
              { label: 'Investment Goal', value: '$2.5M' },
              { label: 'Lives Impacted', value: '3 Million' },
              { label: 'Hectares Restored', value: '25,000+' },
            ].map((goal) => (
              <div key={goal.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-extrabold text-nature mb-1">{goal.value}</div>
                <div className="text-xs uppercase tracking-widest text-white/50">{goal.label}</div>
              </div>
            ))}
          </div>
          <Link
            href="/partnership"
            className="bg-white text-primary hover:bg-accent px-10 py-4 rounded-full font-bold text-lg transition-all"
          >
            Join the Movement
          </Link>
        </div>
      </section>

      {/* Partner Recognition */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-slate-400 mb-4">Our Funding Partners</h3>
            <div className="w-16 h-1 bg-nature mx-auto rounded-full" />
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grayscale hover:grayscale-0 transition-all duration-500"
            >
              <img 
                src="https://lh3.googleusercontent.com/d/10mH8lY2PVVA_1BGt7axk0YN767yfxLxv" 
                alt="Funding Partner" 
                className="h-16 md:h-24 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="grayscale hover:grayscale-0 transition-all duration-500"
            >
              <img 
                src="https://lh3.googleusercontent.com/d/10nWpVlyT4cws_SJ2QeJYUAi9WDWB6p6q" 
                alt="Funding Partner" 
                className="h-16 md:h-24 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
