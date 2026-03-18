"use client";
import React from 'react';
import { motion } from 'motion/react';

const images = [
  {
    url: 'https://lh3.googleusercontent.com/d/1eIVzjhAyEd0KiobadVEOBV7FJUwZUc9j',
    alt: 'Climate Leadership Discussion'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1UYSh8YZaVFXNXsBbQl6JA02hsWKitJhd',
    alt: 'Collaborative Planning'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1Y0_kE1G1XLDTjZaj-cGs_Zf_bCHpUDhM',
    alt: 'Nursery Bed Tour'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/189WbrClRS1lTtRK9IkqwrYFghi86uMQS',
    alt: 'Future Climate Leaders'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1LR33aFAnCyalRmoI5kEbs72MSiPkxGbF',
    alt: 'Community Farming'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1jRzPfyVDwN6Prk-9YbRqmHTW4_6n8Fqa',
    alt: 'Sustainable Harvest'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1RJSjxfTBSeKG6jmzcEOv48u-fqqzBOVB',
    alt: 'Local Empowerment'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/16Ka3JzUO-xiDm-po-A3OBV_pvSBQp-FQ',
    alt: 'Keyhole Garden Success'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1QojRbh6H6j7E8kZ-y5_r3AARRv-CfemP',
    alt: 'Early Childhood Education'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1WWXgk51asZLejfetyOSa5wDw6CRXe_pu',
    alt: 'Students Planting Trees'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/17nk-Y4gAmjG22tmQZyVMHFd9fTUqFdGd',
    alt: 'Climate Awareness Workshop'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1moobx2GUPNaCqwzG7uYUEQpD_-GfX8SZ',
    alt: 'Hands-on Learning'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/14TwZkoAGi9eAGY5fkCPY9Q32_6IJ9_G7',
    alt: 'Youth Environmental Action'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1DiAibMGQDOSo7J0Y7hDEeFVzYs9n-AHp',
    alt: 'Future Stewards'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1do9OuPUiSR4IsbvLQtVIMG8u7paQP0yS',
    alt: 'Community Restoration'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA',
    alt: 'Sustainable Agriculture'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1E-dgr7FjMuBcuXBMZb5daQv88esKnFqW',
    alt: 'Youth Engagement'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1QL7ZMwtfxz5G2Pr0jGu3Hlsb_5ATRzZd',
    alt: 'Climate Resilience'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb',
    alt: 'Tree Planting Drive'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1o0V6JEZT-OCctqmLn0r9mKTrK0YDS5Hn',
    alt: 'Impactful Partnership'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/14xLdl57wZAS91cgxX9k-H0MNGsPj3Z1b',
    alt: 'Faith & Environment'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1hgke3UkO8pXS2TN9BOGH1pw1bikIe2l4',
    alt: 'Mosque Donation'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1YQqVmx1EZQ55FcGfFk-YkmcRQC2ba_Ws',
    alt: 'Community Seedlings'
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1q1oSgs6eLwhqTGlr-qmHKzCmzh67IcNs',
    alt: 'Rwamagana Green Initiative'
  }
];

export default function ScrollingGallery() {
  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images];

  return (
    <div className="w-full overflow-hidden bg-slate-50 py-12 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-3">
          <span className="w-8 h-1 bg-nature rounded-full" />
          Our Impact in Action
        </h2>
      </div>
      
      <div className="relative flex">
        <motion.div
          className="flex gap-6 px-6"
          animate={{
            x: ['0%', '-50%'],
          }}
          transition={{
            duration: 30,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {duplicatedImages.map((image, idx) => (
            <div
              key={idx}
              className="relative flex-shrink-0 w-72 h-96 md:w-80 md:h-[450px] rounded-2xl overflow-hidden shadow-lg group border border-slate-200/50"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <p className="text-nature font-bold text-xs tracking-widest uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Impact Story
                </p>
                <h3 className="text-white font-display font-bold text-lg leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {image.alt}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
