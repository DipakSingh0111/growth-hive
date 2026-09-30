"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { site, type CaseStudiesData, type SectionProps } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function CaseStudiesSection({
  data,
  className,
}: SectionProps<CaseStudiesData> = {}) {
  const caseStudies = data ?? site.caseStudies;

  if (!caseStudies) return null;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-white md: ${className ??""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-[1.5px] w-16 bg-[#0066ff]" />
            <span className="text-[#0066ff] font-extrabold text-[13px] tracking-[0.2em] uppercase">
              {caseStudies.badge}
            </span>
            <span className="h-[1.5px] w-16 bg-[#0066ff]" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#001533] tracking-tight leading-tight mb-5 xl:whitespace-nowrap">
            {caseStudies.heading.main}
            <span className="text-[#0066ff]">{caseStudies.heading.highlight}</span>
          </h2>
          <p className="text-[#596a85] text-base md:text-[17px] leading-relaxed max-w-2xl mx-auto">
            {caseStudies.description}
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {caseStudies.list.map((study, index) => (
            <motion.div
              key={study.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[1.25rem] border border-[#e6f0ff] shadow-sm hover:shadow-[0_8px_30px_rgba(0,102,255,0.1)] transition-shadow duration-300 overflow-hidden flex flex-col group"
            >
              <div className="relative w-full h-[180px] overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="mb-3">
                  <span className="inline-block bg-[#e6f0ff] text-[#0066ff] text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {study.category}
                  </span>
                </div>
                
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Link href={`/case-studies/${study.slug}`} className="hover:text-[#0066ff] transition-colors">
                    <h3 className="text-[#001533] font-bold text-[17px] leading-tight">
                      {study.title}
                    </h3>
                  </Link>
                  <Link href={`/case-studies/${study.slug}`} className="shrink-0 w-7 h-7 rounded-full bg-[#e6f0ff] text-[#0066ff] flex items-center justify-center transition-colors hover:bg-[#0066ff] hover:text-white group-hover:bg-[#0066ff] group-hover:text-white">
                    <BsArrowRight size={14} className="stroke-[1]" />
                  </Link>
                </div>

                <p className="text-[#596a85] text-[13px] leading-relaxed mt-1">
                  {study.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
