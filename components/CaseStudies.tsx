"use client";
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { site, type CaseStudiesData, type SectionProps } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function CaseStudies({
  data,
  className,
}: SectionProps<CaseStudiesData> = {}) {
  const caseStudies = data ?? site.caseStudies;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-[#f8f9fa] sm: sm: ${className ??""}`.trim()}
    >
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 md:px-8"
      >
        
        {/* Header */}
        <motion.div variants={fadeUp} className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-[#0099ff]"></div>
            <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">{caseStudies.badge}</span>
            <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
          </div>
          <h2 className="text-3xl md:text-[2.5rem] lg:text-[2.75rem] font-extrabold text-[#001730] leading-[1.2] tracking-tight mb-5 max-w-4xl whitespace-pre-line">
            {caseStudies.heading.main} <span className="text-[#0099ff]">{caseStudies.heading.highlight}</span>
          </h2>
          <p className="text-[#5a6b82] text-base md:text-lg max-w-3xl font-medium">
            {caseStudies.description}
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-6 sm:mb-8">
          {caseStudies.list.slice(0, 4).map((item, index) => (
            <motion.div variants={fadeUp} key={index} className="bg-white rounded-[1.25rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col group cursor-pointer hover:shadow-xl transition-all duration-300 pb-2">
              <Link href={`/case-studies/${item.slug}`} className="flex flex-col h-full">
                
                {/* Image */}
                <div className="w-full h-44 md:h-52 lg:h-44 relative overflow-hidden bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                
                {/* Content */}
                <div className="px-6 pt-5 pb-4 flex flex-col flex-grow">
                  <div className="mb-3">
                    <span className="inline-block bg-[#e5f0ff] text-[#0066ff] text-[11px] font-bold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] leading-snug">{item.title}</h3>
                    <div className="w-8 h-8 shrink-0 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center group-hover:bg-[#0099ff] group-hover:text-white transition-colors duration-300">
                      <ArrowRight size={16} strokeWidth={2.5} />
                    </div>
                  </div>

                  <p className="text-[#5a6b82] text-xs md:text-[13px] leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="flex justify-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-3 bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-sm sm:text-base px-7 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
          >
            View All Case Studies
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

      </motion.div>
    </section>
  );
}
