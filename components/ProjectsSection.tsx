"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import {
  ShoppingCart,
  Home,
  HeartPulse,
  GraduationCap,
  Utensils,
  Plane,
} from "lucide-react";
import { site, type ProjectsData, type SectionProps } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function getCategoryIcon(iconName: string, size = 14) {
  switch (iconName) {
    case "ShoppingCart":
      return <ShoppingCart size={size} />;
    case "Home":
      return <Home size={size} />;
    case "HeartPulse":
      return <HeartPulse size={size} />;
    case "GraduationCap":
      return <GraduationCap size={size} />;
    case "Utensils":
      return <Utensils size={size} />;
    case "Plane":
      return <Plane size={size} />;
    default:
      return <ShoppingCart size={size} />;
  }
}

export default function ProjectsSection({
  data,
  className,
}: SectionProps<ProjectsData> = {}) {
  const projects = data ?? site.projects;

  if (!projects) return null;

  return (
    <section
      className={`bg-white pt-6 sm:pt-8 md:pt-12 pb-10 sm:pb-14 md:pb-20 ${className ?? ""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8 md:mb-12 px-1">
          <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3">
            <span className="h-px sm:h-[1.5px] w-8 sm:w-12 md:w-16 bg-[#0066ff] shrink-0" />
            <span className="text-[#0066ff] font-extrabold text-[11px] sm:text-[13px] tracking-[0.15em] sm:tracking-[0.2em] uppercase whitespace-nowrap">
              {projects.badge}
            </span>
            <span className="h-px sm:h-[1.5px] w-8 sm:w-12 md:w-16 bg-[#0066ff] shrink-0" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#001533] tracking-tight leading-[1.2] mb-2 sm:mb-3 xl:whitespace-nowrap">
            {projects.heading.main}
            <span className="text-[#0066ff]">{projects.heading.highlight}</span>
          </h2>

          <p className="text-[#596a85] text-sm sm:text-base md:text-[17px] leading-relaxed max-w-xl sm:max-w-2xl mx-auto">
            {projects.description}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {projects.list.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl sm:rounded-[1.25rem] overflow-hidden flex flex-col group transition-all duration-300 border bg-white border-[#e6f0ff] shadow-sm hover:bg-[#002855] hover:border-[#002855] hover:shadow-xl"
            >
              <div className="relative w-full h-44 sm:h-[200px] md:h-[240px] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#0055ff] text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full flex items-center gap-2 shadow-md">
                  {getCategoryIcon(project.icon, 16)}
                  <span className="text-xs sm:text-sm font-bold tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-1 transition-colors duration-300">
                <h3 className="font-extrabold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 text-[#001f3f] group-hover:text-white transition-colors duration-300 leading-snug">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed mb-5 sm:mb-6 flex-1 text-gray-500 group-hover:text-blue-100 transition-colors duration-300">
                  {project.description}
                </p>

                <Link
                  href="#"
                  className="inline-flex items-center gap-2 font-bold text-sm sm:text-[15px] transition-colors mt-auto w-fit group/btn text-[#001f3f] group-hover:text-white"
                >
                  View Live Project
                  <div className="size-6 rounded-full flex items-center justify-center transition-colors bg-[#e6f0ff] text-[#0055ff] group-hover:bg-[#0055ff] group-hover:text-white group-hover/btn:shadow-lg">
                    <BsArrowRight size={14} className="stroke-[1]" />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
