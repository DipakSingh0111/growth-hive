"use client";
import React from 'react';
import Image from 'next/image';
import { Lightbulb, Code, Pencil, BarChart, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import data from '../data/growthHive.json';
import { GrowthHiveData } from '../types/growthHive';

const getTeamIcon = (iconName: string) => {
  switch (iconName) {
    case 'Lightbulb': return <Lightbulb size={20} className="text-[#0099ff]" />;
    case 'Code': return <Code size={20} className="text-[#0099ff]" />;
    case 'Pencil': return <Pencil size={20} className="text-[#0099ff]" />;
    case 'BarChart': return <BarChart size={20} className="text-[#0099ff]" />;
    default: return null;
  }
};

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

export default function Team() {
  const typedData = data as GrowthHiveData;
  const { team } = typedData;

  return (
    <section className="bg-[#001229] text-white py-12">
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
            <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">{team.badge}</span>
            <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
          </div>
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold leading-[1.2] tracking-tight mb-5 max-w-4xl whitespace-pre-line">
            {team.heading.main} <span className="text-[#0099ff]">{team.heading.highlight}</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-3xl font-medium">
            {team.description}
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.members.map((member, index) => (
            <motion.div variants={fadeUp} key={index} className="bg-[#001730] border border-[#003b70] rounded-2xl p-8 flex flex-col items-center text-center relative group hover:border-[#0099ff]/50 transition-colors duration-300">
              
              {/* Floating Top Right Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full border border-[#003b70] flex items-center justify-center bg-[#001229] group-hover:border-[#0099ff] transition-colors">
                {getTeamIcon(member.icon)}
              </div>

              {/* Glowing Image */}
              <div className="relative mb-6 mt-4">
                <div className="w-28 h-28 rounded-full overflow-hidden shadow-[0_0_40px_rgba(0,153,255,0.5)] border-2 border-[#0055ff] z-10 relative bg-[#0055ff]">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    width={112} 
                    height={112} 
                    className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all"
                    unoptimized
                  />
                </div>
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
              <span className="text-[#00d2ff] text-xs font-semibold mb-5 tracking-wide">{member.role}</span>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed px-2 flex-grow">
                {member.desc}
              </p>

              {/* Button */}
              <button className="flex items-center gap-2 border border-[#0055ff] bg-[#001229]/50 hover:bg-[#0055ff] text-white text-xs font-medium px-6 py-2.5 rounded-full transition-all duration-300">
                Get to Know {member.gender}
                <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
