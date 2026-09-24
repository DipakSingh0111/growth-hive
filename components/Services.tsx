"use client";
import React from 'react';
import { ArrowRight, Search, Code, Monitor } from 'lucide-react';
import { TbHandClick } from 'react-icons/tb';
import { motion } from 'framer-motion';
import data from '../data/growthHive.json';
import { GrowthHiveData } from '../types/growthHive';
import Link from 'next/link';

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'TbHandClick':
      return <TbHandClick className="text-white" size={32} strokeWidth={1.5} />;
    case 'SEO_Custom':
      return (
        <div className="relative flex items-center justify-center">
          <Search className="text-white" size={34} strokeWidth={2} />
          <span className="absolute text-[10px] font-bold text-white mb-[2px] ml-[-4px]">SEO</span>
        </div>
      );
    case 'WebDev_Custom':
      return (
        <div className="relative flex items-center justify-center">
          <Monitor className="text-white" size={34} strokeWidth={1.5} />
          <span className="absolute text-[12px] font-bold text-white mt-1">&lt;/&gt;</span>
        </div>
      );
    default:
      return null;
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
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

export default function Services() {
  const typedData = data as GrowthHiveData;
  const { services } = typedData;

  return (
    <section className="bg-[#001730] text-white py-12">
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
            <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">{services.badge}</span>
            <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
          </div>
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold leading-[1.2] tracking-tight mb-5 max-w-4xl whitespace-pre-line">
            {services.heading.main} <span className="text-[#0099ff]">{services.heading.highlight}</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-3xl font-medium">
            {services.description}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.list.slice(0, 3).map((service, index) => (
            <motion.div variants={fadeUp} key={index} className="bg-[#001229] rounded-[1rem] overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border border-[#0055ff]/40 shadow-[0_4px_20px_rgba(0,0,0,0.2)] flex flex-col relative">
              
              {/* Image Section */}
              <div className="w-full h-[14rem] relative bg-gray-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                {/* Top Right Shape Icon */}
                <div className="absolute top-0 right-0 w-[4.5rem] h-[4.5rem] bg-gradient-to-br from-[#00bfff] to-[#0055ff] rounded-bl-[2.5rem] flex items-center justify-center z-10 shadow-lg">
                  {getServiceIcon(service.icon)}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-7 flex flex-col flex-grow">
                <h3 className="text-[1.35rem] font-bold mb-4">{service.title}</h3>
                <p className="text-[#94a3b8] text-[15px] leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                
                {/* Read More Link */}
                <Link href={`/services/${service.slug}`} className="inline-flex flex-col gap-1 w-max group/link">
                  <span className="flex items-center gap-2 text-[#00bfff] font-bold text-[15px] group-hover/link:text-white transition-colors">
                    Read More <ArrowRight size={18} strokeWidth={2.5} />
                  </span>
                  <div className="h-[2px] w-8 bg-[#00bfff] group-hover/link:bg-white group-hover/link:w-full transition-all duration-300"></div>
                </Link>
              </div>

            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
