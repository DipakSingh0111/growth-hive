"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { site, type MissionVisionData, type SectionProps } from "@/data";

const textContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const textItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as any } }
};

const imageVariant = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" as any } }
};

export default function MissionVisionSection({
  data,
  className,
}: SectionProps<MissionVisionData> = {}) {
  const mv = data ?? site.missionAndVision;

  if (!mv) return null;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-white md: md: overflow-hidden ${className ??""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto px-4 md:px-8 flex flex-col gap-16 md:gap-20 lg:gap-12">
        
        {/* Vision Section (Image Left, Text Right) */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            variants={imageVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative w-full mx-auto lg:mr-auto isolate">
              {/* Offset Background Shape */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute top-[12%] bottom-[-6%] left-[-5%] right-[18%] bg-gradient-to-tr from-[#22c3ff] via-[#5f9bff] to-[#8470ff] rounded-2xl sm:rounded-3xl -z-10" 
              />
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl aspect-[16/9]">
                <Image
                  src={mv.vision.image}
                  alt={mv.vision.heading.main}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={textContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <motion.div variants={textItem} className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 md:w-12 bg-[#0099ff]" />
              <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
                {mv.vision.badge}
              </span>
            </motion.div>
            
            <motion.h2 variants={textItem} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] leading-tight mb-6 whitespace-pre-line">
              {mv.vision.heading.main}
              <span className="text-[#0099ff]">{mv.vision.heading.highlight}</span>
            </motion.h2>
            
            <motion.p variants={textItem} className="text-gray-600 text-base md:text-[17px] leading-relaxed w-full lg:w-[95%]">
              {mv.vision.description}
            </motion.p>
          </motion.div>
        </div>

        {/* Mission Section (Text Left, Image Right) */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            variants={textContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <motion.div variants={textItem} className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 md:w-12 bg-[#0099ff]" />
              <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
                {mv.mission.badge}
              </span>
            </motion.div>
            
            <motion.h2 variants={textItem} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] leading-tight mb-6 whitespace-pre-line">
              {mv.mission.heading.main}
              <span className="text-[#0099ff]">{mv.mission.heading.highlight}</span>
            </motion.h2>
            
            <motion.p variants={textItem} className="text-gray-600 text-base md:text-[17px] leading-relaxed w-full lg:w-[95%]">
              {mv.mission.description}
            </motion.p>
          </motion.div>

          <motion.div
            variants={imageVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative w-full mx-auto lg:ml-auto isolate">
              {/* Offset Background Shape */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute top-[12%] bottom-[-6%] right-[-5%] left-[18%] bg-gradient-to-tl from-[#22c3ff] via-[#5f9bff] to-[#8470ff] rounded-2xl sm:rounded-3xl -z-10" 
              />
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl aspect-[16/9]">
                <Image
                  src={mv.mission.image}
                  alt={mv.mission.heading.main}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
