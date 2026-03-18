"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2, Camera, ChevronLeft, ChevronRight, ExternalLink, ArrowRight } from 'lucide-react';

const externalGalleries = [
  {
    title: "Umuganda for Future: Agroforestry Lessons",
    url: "https://hereforhopefoundation39.pixieset.com/umugandaforfuturelivingthelessionsofagroforestry/",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auhref=format&fit=crop&q=80&w=800",
    date: "2025"
  },
  {
    title: "Eco Green and Food Security",
    url: "https://hereforhopefoundation39.pixieset.com/ecogreenandfood/",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auhref=format&fit=crop&q=80&w=800",
    date: "2025"
  },
  {
    title: "EP Gisubizo Eco Green Initiative",
    url: "https://hereforhopefoundation39.pixieset.com/epgisubizoecogreeninitiative/",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auhref=format&fit=crop&q=80&w=800",
    date: "2025"
  },
  {
    title: "Foundation General Collection",
    url: "https://galleries.pixieset.com/collections/100557174/sets/144062728",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auhref=format&fit=crop&q=80&w=800",
    date: "2024-2025"
  },
  {
    title: "Youth Climate Adaptation Day 2024",
    url: "https://hereforhopefoundation.pixieset.com/umuganda4youthclimateadapatationday2024/",
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auhref=format&fit=crop&q=80&w=800",
    date: "August 2024"
  },
  {
    title: "UR Event: Climate Adaptation Drive",
    url: "https://hereforhopefoundation.pixieset.com/ureventumuganda4youthclimateadaptation/",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auhref=format&fit=crop&q=80&w=800",
    date: "2024"
  },
  {
    title: "Umuganda: Kayonza Gatebe Village",
    url: "https://hereforhopefoundation.pixieset.com/umugandakayonzagatebevillage/",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auhref=format&fit=crop&q=80&w=800",
    date: "2024"
  }
];

const galleryImages = [
  {
    url: "https://lh3.googleusercontent.com/d/1U2LtYvwnwy2xplb39Dc8EWrNFR5Cccow",
    title: "RBA Visit: Media Engagement",
    category: "Media",
    description: "Our team engaging with Rwanda Broadcasting Agency to share our mission and impact."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1KOo-PlKTPhGmX2yT0ga5jiO4MNhA3IRv",
    title: "RBA Visit: Studio Session",
    category: "Media",
    description: "Discussing climate action and youth empowerment on national television."
  },
  {
    url: "https://lh3.googleusercontent.com/d/16PCKEAWVgZSE1V4jo1TVhYOPkWQyaC6B",
    title: "RBA Visit: Team Collaboration",
    category: "Media",
    description: "The H4H team at the RBA headquarters, strengthening our partnership for environmental advocacy."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1mVctCOi7CzepBmzdsUEuxPr2IXUdpwJl",
    title: "Umuganda for Youth 2024: Community Action",
    category: "Youth",
    description: "Young volunteers coming together for community service and environmental restoration."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1HTLhdbsYHABCvZlfsjgUHXQm_02o2jZK",
    title: "Umuganda for Youth 2024: Tree Planting",
    category: "Restoration",
    description: "Youth leaders leading the way in our massive reforestation efforts."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1Guh3BnaTm3bTViEXyxk0BMwUkEOhQ32c",
    title: "Umuganda for Youth 2024: Team Spirit",
    category: "Community",
    description: "The energy and passion of our young volunteers during the 2024 Umuganda event."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1mqT5gMuWF4F3rRYRpkFHtJ5il2QGX9EP",
    title: "Umuganda for Youth 2024: Landscape Restoration",
    category: "Restoration",
    description: "Transforming degraded lands into green spaces through collective youth action."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1IXv3sGerU7hfcnJ3Rs25qAIKmJPTJn3y",
    title: "Umuganda for Youth 2024: Education in Action",
    category: "Education",
    description: "Learning about sustainable practices while working on the ground."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1K0N30IXMisoOPXwAVZl5-KU_5qB5xUez",
    title: "Umuganda for Youth 2024: Future Leaders",
    category: "Youth",
    description: "Empowering the next generation of climate champions in Rwanda."
  },
  {
    url: "https://lh3.googleusercontent.com/d/1UMPtA18Ar_mw2JLefX0y7_b3xRjfzzri",
    title: "Umuganda for Youth 2024: Community Impact",
    category: "Community",
    description: "The visible results of community-led environmental initiatives."
  },
  {
    url: "https://lh3.googleusercontent.com/d/128MAmL8SPvTiK4bA7c4_i_hKaKBkqFWn",
    title: "Umuganda for Youth 2024: Collective Effort",
    category: "Community",
    description: "Coming together for a greener and more resilient future."
  }
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Media', 'Youth', 'Restoration', 'Community', 'Education'];

  const filteredImages = galleryImages.filter(img => 
    activeCategory === 'All' || img.category === activeCategory
  );

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryImages.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const selectedImage = selectedIndex !== null ? galleryImages[selectedIndex] : null;

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-primary py-24 px-6 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auhref=format&fit=crop&q=80&w=1920" alt="pattern" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-nature/20 rounded-3xl flex items-center justify-center text-nature mx-auto mb-8 border border-nature/30"
          >
            <Camera size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold mb-6"
          >
            Impact Gallery
          </motion.h1>
          <p className="text-xl text-white/70">
            Visualizing our journey of restoration and empowerment across Rwanda.
          </p>
        </div>
      </section>


      {/* Featured Images Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-display font-bold text-primary mb-4">Event Highlights</h2>
              <p className="text-slate-500">Capturing the moments that define our impact on the ground.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-nature text-white shadow-lg'
                      : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredImages.map((image, idx) => (
                <motion.div
                  key={image.url}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-square rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
                  onClick={() => setSelectedIndex(idx)}
                >
                  <img 
                    src={image.url} 
                    alt={image.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                    <span className="text-nature text-[10px] font-bold uppercase tracking-widest mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-white text-xl font-display font-bold mb-2">{image.title}</h3>
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                      <Maximize2 size={20} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* External Galleries Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Full Event Collections</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Explore our comprehensive photo collections from major events and initiatives on our official Pixieset galleries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {externalGalleries.map((gallery, idx) => (
              <motion.a
                key={idx}
                href={gallery.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img 
                    src={gallery.image} 
                    alt={gallery.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-nature uppercase tracking-[0.2em]">
                      {gallery.date}
                    </span>
                    <ExternalLink size={16} className="text-slate-300 group-hover:text-nature transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-primary mb-6 group-hover:text-nature transition-colors">
                    {gallery.title}
                  </h3>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                    View Full Gallery <ArrowRight size={16} />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Carousel */}
      <AnimatePresence>
        {selectedIndex !== null && selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedIndex(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-50"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={40} />
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all z-50"
              onClick={handlePrev}
            >
              <ChevronLeft size={32} />
            </button>

            <button
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all z-50"
              onClick={handleNext}
            >
              <ChevronRight size={32} />
            </button>
            
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9, opacity: 0, x: 20 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              exit={{ scale: 0.9, opacity: 0, x: -20 }}
              className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-2xl bg-black/40 flex items-center justify-center min-h-[40vh]">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[80vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-white">
                <span className="inline-block px-4 py-1 bg-nature/20 border border-nature/30 rounded-full text-nature text-xs font-bold uppercase tracking-widest mb-6">
                  {selectedImage.category}
                </span>
                <h2 className="text-4xl font-display font-bold mb-6">
                  {selectedImage.title}
                </h2>
                <p className="text-lg text-white/60 leading-relaxed mb-8">
                  {selectedImage.description}
                </p>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-sm text-white/40 italic">
                    "Every image tells a story of resilience. This visual documentation captures the heart of our mission in Rwanda's Eastern Province."
                  </p>
                </div>
                <div className="mt-8 text-white/30 text-sm font-medium">
                  Image {selectedIndex + 1} of {galleryImages.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
