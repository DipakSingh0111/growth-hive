"use client";
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import data from '../data/growthHive.json';
import { GrowthHiveData } from '../types/growthHive';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Blog() {
  const typedData = data as GrowthHiveData;
  const { blog } = typedData;

  return (
    <section className="bg-white py-12">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 md:px-8"
      >
        
        {/* Header */}
        <motion.div variants={fadeUp} className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-[#0099ff]"></div>
            <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">{blog.badge}</span>
            <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
          </div>
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-[#001730] leading-[1.2] tracking-tight mb-5 max-w-4xl whitespace-pre-line">
            {blog.heading.main} <span className="text-[#0099ff]">{blog.heading.highlight}</span>
          </h2>
          <p className="text-[#5a6b82] text-base md:text-lg max-w-3xl font-medium">
            {blog.description}
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blog.posts.map((post, index) => (
            <motion.div variants={fadeUp} key={index} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow duration-300">
              {/* Image with category pill */}
              <div className="w-full h-56 relative overflow-hidden bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-4 left-4 bg-[#0099ff] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md z-10">
                  {post.category}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <span className="text-gray-400 text-sm mb-2 block">{post.date}</span>
                <h3 className="text-[#001f3f] font-bold text-xl mb-3 group-hover:text-[#0066ff] transition-colors">{post.title}</h3>
                <p className="text-gray-500 mb-5 line-clamp-2">
                  {post.description}
                </p>
                <a href="#" className="flex items-center gap-2 text-[#0066ff] font-bold hover:text-[#004bb5] transition-colors">
                  Read More <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
