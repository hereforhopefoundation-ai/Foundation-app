"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, ArrowRight, Search, Tag, Play } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/src/lib/utils';

const categories = [
  'All',
  'Climate Action',
  'Agriculture',
  'Community',
  'Youth',
  'Success Stories',
  'News'
];

const blogPosts = [
  {
    id: 2,
    title: "\"My Children Are Healthy Now\": How a Keyhole Garden Changed Everything for Immaculate",
    excerpt: "The sun is warm on her back as Immaculate kneels beside the stone wall of her keyhole garden, gently twisting a ripe tomato from its vine. For Immaculate, this garden represents her children’s future.",
    category: "Agriculture",
    date: "March 10, 2026",
    author: "Jean Damascene",
    image: "https://lh3.googleusercontent.com/d/18qUYxd3IT8WyW3tT8mbY4n2VpRyqc7ti"
  },
  {
    id: 7,
    title: "ALU and Here For Hope Foundation Forge Strategic Partnership to Cultivate Next Generation of Climate Leaders",
    excerpt: "In a significant step towards integrating academic leadership with grassroots environmental action, a delegation from the African Leadership University (ALU) recently visited the Here For Hope Foundation.",
    category: "Climate Action",
    date: "March 8, 2026",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1eIVzjhAyEd0KiobadVEOBV7FJUwZUc9j"
  },
  {
    id: 9,
    title: "Faith & Environment: 1,000 Trees for Rwamagana Mosques",
    excerpt: "In a landmark initiative uniting spiritual leadership with environmental stewardship, the Here For Hope Foundation donated 1,000 tree seedlings to two mosques in Rwamagana District.",
    category: "Climate Action",
    date: "February 15, 2026",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1q1oSgs6eLwhqTGlr-qmHKzCmzh67IcNs"
  },
  {
    id: 10,
    title: "Proud Moment: Here For Hope Foundation Featured on Rwanda Broadcasting Agency (RBA)",
    excerpt: "Our team had the honour of being featured on RBA to discuss our mission of driving environmental protection through climate action and youth engagement.",
    category: "News",
    date: "May 12, 2025",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1U2LtYvwnwy2xplb39Dc8EWrNFR5Cccow",
    hasVideo: true
  },
  {
    id: 11,
    title: "From Global Stage to Local Action: Planting a Legacy of People, Planet, and Profit in Gatsibo",
    excerpt: "In a powerful display of community solidarity, the Here For Hope Foundation partnered with the Gatsibo District Police Unit to launch the 'Umuganda for Our Future' initiative.",
    category: "Climate Action",
    date: "October 25, 2025",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/17LzLy_syNFqBFR1T8FHmDl5VTjjBxvGK"
  },
  {
    id: 12,
    title: "From Kayonza to COP29: Amplifying the Voices of Rwanda's Next Generation",
    excerpt: "The Global Green Project and Here For Hope Foundation hosted the 'Children and Youth for Climate Change Forum' to transform young voices into tangible climate action.",
    category: "Youth",
    date: "August 15, 2024",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1P_jUVYO4GGjgALn0wiS38KKmLf6WirVz"
  },
  {
    id: 13,
    title: "From the Hills of Rwanda to the Global Stage: Nourishing Children and the Planet",
    excerpt: "Our team participated in the Global Plant-Based School Food Network meeting to advocate for nutritious, sustainable school meals for every child.",
    category: "Success Stories",
    date: "March 9, 2026",
    author: "H4H Team",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auhref=format&fit=crop&q=80&w=1200&h=600"
  },
  {
    id: 14,
    title: "From the Ambassador's Residence to the Frontlines: A Call to Action for Rwanda's Most Vulnerable",
    excerpt: "The Here For Hope Foundation was honoured to present our 2024-2025 Annual Report to a distinguished gathering of ambassadors and development leaders.",
    category: "Success Stories",
    date: "June 24, 2025",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1DSR7BZYOhnIkRJ9SD6mnuJnGTSA09Fug"
  },
  {
    id: 15,
    title: "A Landmark Endorsement: REMA Partners with Here For Hope to Scale Climate Resilience in Eastern Province",
    excerpt: "The Rwanda Environment Management Authority (REMA) has formally expressed its willingness to collaborate with our foundation to enhance climate resilience in the Eastern Province.",
    category: "Success Stories",
    date: "August 6, 2025",
    author: "H4H Team",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auhref=format&fit=crop&q=80&w=1200&h=600"
  },
  {
    id: 16,
    title: "Umuganda for Youth 2024: Mobilizing the Next Generation for Environmental Restoration",
    excerpt: "In a powerful display of youth-led climate action, hundreds of young volunteers gathered for the 2024 Umuganda to restore local ecosystems and plant a legacy of green.",
    category: "Youth",
    date: "November 30, 2024",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1HTLhdbsYHABCvZlfsjgUHXQm_02o2jZK"
  },
  {
    id: 17,
    title: "Green Gold: How Agroforestry Transformed Gakuru Francois's Farm",
    excerpt: "For Gakuru Francois, a smallholder farmer in Rwanda's Eastern Province, the introduction of agroforestry practices was a turning point. Today, his land is not just a source of food, but a thriving ecosystem.",
    category: "Success Stories",
    date: "March 12, 2026",
    author: "H4H Team",
    image: "https://lh3.googleusercontent.com/d/1_4fVfAbFPXl6EhYiDEQXUhzUboMR4HQe",
    objectPosition: "object-top"
  }
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-primary py-20 px-6 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold mb-6"
          >
            News & Stories
          </motion.h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Stay updated with our latest activities, success stories, and insights on climate action in Rwanda.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-12 px-6 sticky top-[72px] z-30 bg-slate-50/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Categories */}
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-bold transition-all border",
                  selectedCategory === category 
                    ? "bg-nature border-nature text-white shadow-lg shadow-nature/20" 
                    : "bg-white border-slate-200 text-slate-600 hover:border-nature hover:text-nature"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-nature/20 focus:border-nature transition-all shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode='popLayout'>
                {filteredPosts.map((post) => (
                  <motion.article
                    key={post.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className={cn(
                          "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
                          (post as any).objectPosition || "object-center"
                        )}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-nature text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                        {post.category}
                      </div>
                      {(post as any).hasVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                          <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/50 group-hover:scale-110 transition-transform">
                            <Play size={24} fill="currentColor" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          {post.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <User size={14} />
                          {post.author}
                        </div>
                      </div>
                      <h3 className="text-xl font-display font-bold text-primary mb-4 group-hover:text-nature transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <Link 
                        href={`/blog/${post.id}`}
                        className="inline-flex items-center gap-2 font-bold text-primary hover:text-nature transition-colors group/link"
                      >
                        Read More 
                        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-6">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-400">No articles found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search or category filter.</p>
              <button 
                onClick={() => {setSelectedCategory('All'); setSearchQuery('');}}
                className="mt-6 text-nature font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-nature/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <Tag className="mx-auto mb-6 text-accent" size={48} />
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Subscribe to our Newsletter</h2>
            <p className="text-white/70 mb-10 max-w-xl mx-auto">
              Get the latest news, success stories, and climate action updates delivered straight to your inbox.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Your email address"
                className="flex-grow px-6 py-4 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:bg-white/20 transition-all text-white placeholder:text-white/40"
              />
              <button className="bg-accent text-primary font-bold px-8 py-4 rounded-2xl hover:bg-white transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
