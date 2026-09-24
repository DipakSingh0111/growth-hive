"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { ShoppingCart, Home, HeartPulse, GraduationCap, Utensils, Plane } from "lucide-react";
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "ShoppingCart": return <ShoppingCart size={14} />;
    case "Home": return <Home size={14} />;
    case "HeartPulse": return <HeartPulse size={14} />;
    case "GraduationCap": return <GraduationCap size={14} />;
    case "Utensils": return <Utensils size={14} />;
    case "Plane": return <Plane size={14} />;
    default: return <ShoppingCart size={14} />;
  }
}

export default function ProjectsSection() {
  const typedData = data as GrowthHiveData;
  const projects = typedData.projects;

  if (!projects) return null;

  return (
    <section className="bg-white pt-10 md:pt-14 pb-16 md:pb-24">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-[1.5px] w-16 bg-[#0066ff]" />
            <span className="text-[#0066ff] font-extrabold text-[13px] tracking-[0.2em] uppercase">
              {projects.badge}
            </span>
            <span className="h-[1.5px] w-16 bg-[#0066ff]" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-[#001533] tracking-tight leading-tight mb-5 md:whitespace-nowrap">
            {projects.heading.main}
            <span className="text-[#0066ff]">{projects.heading.highlight}</span>
          </h2>
          <p className="text-[#596a85] text-base md:text-[17px] leading-relaxed max-w-2xl mx-auto">
            {projects.description}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.list.map((project, index) => {
            return (
              <motion.div
                key={project.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.1 }}
                className="rounded-[1.25rem] overflow-hidden flex flex-col group transition-all duration-300 border bg-white border-[#e6f0ff] shadow-sm hover:bg-[#002855] hover:border-[#002855] hover:shadow-xl"
              >
                {/* Top Image Area */}
                <div className="relative w-full h-[220px] md:h-[240px] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-[#0055ff] text-white px-4 py-1.5 rounded-full flex items-center gap-2 shadow-md">
                    {getCategoryIcon(project.icon)}
                    <span className="text-xs font-bold tracking-wider">{project.category}</span>
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div className="p-6 md:p-8 flex flex-col flex-1 transition-colors duration-300">
                  <h3 className="font-extrabold text-xl md:text-2xl mb-3 text-[#001f3f] group-hover:text-white transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-[15px] leading-relaxed mb-6 flex-1 text-gray-500 group-hover:text-blue-100 transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  <Link 
                    href="#" 
                    className="inline-flex items-center gap-2 font-bold text-[15px] transition-colors mt-auto w-fit group/btn text-[#001f3f] group-hover:text-white"
                  >
                    View Live Project 
                    <div className="w-6 h-6 rounded-full flex items-center justify-center transition-colors bg-[#e6f0ff] text-[#0055ff] group-hover:bg-[#0055ff] group-hover:text-white group-hover/btn:shadow-lg">
                      <BsArrowRight size={14} className="stroke-[1]" />
                    </div>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
