"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";
import { TbHandClick, TbSeo, TbChartBar } from "react-icons/tb";
import { HiOutlineSpeakerphone, HiOutlineMail } from "react-icons/hi";
import { BsArrowRight } from "react-icons/bs";
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function getIconComponent(iconName: string) {
  switch (iconName) {
    case "TbHandClick": return <TbHandClick size={28} />;
    case "TbSeo": return <TbSeo size={28} />;
    case "FaCode": return <FaCode size={28} />;
    case "HiOutlineSpeakerphone": return <HiOutlineSpeakerphone size={28} />;
    case "HiOutlineMail": return <HiOutlineMail size={28} />;
    case "TbChartBar": return <TbChartBar size={28} />;
    default: return <TbHandClick size={28} />;
  }
}

export default function ServicesSection() {
  const typedData = data as GrowthHiveData;
  const services = typedData.services;

  if (!services) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[2px] w-12 bg-[#0099ff]" />
            <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
              {services.badge}
            </span>
            <span className="h-[2px] w-12 bg-[#0099ff]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] leading-tight mb-5">
            {services.heading.main}
            <span className="text-[#0099ff]">{services.heading.highlight}</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            {services.description}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.list.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-[#d6eaff] shadow-[0_8px_24px_rgba(0,102,255,0.06)] overflow-hidden flex flex-col group hover:shadow-[0_12px_36px_rgba(0,102,255,0.12)] transition-shadow duration-300"
            >
              <div className="relative w-full h-[220px] overflow-hidden">
                <Image
                  src={service.image || "/images/placeholder.jpg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                <div className="absolute top-0 right-0 bg-[#0099ff] w-[72px] h-[72px] md:w-[84px] md:h-[84px] rounded-bl-[2.5rem] flex items-center justify-center text-white z-10 shadow-[0_8px_16px_rgba(0,153,255,0.3)] border-l-4 border-b-4 border-white">
                  {getIconComponent(service.icon)}
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-1">
                <h3 className="text-[#001f3f] font-extrabold text-xl md:text-2xl mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>
                
                <Link 
                  href={`/services/${service.slug}`} 
                  className="inline-flex items-center gap-2 text-[#0099ff] font-bold text-sm hover:text-[#001f3f] transition-colors mt-auto w-fit"
                >
                  Read More <BsArrowRight size={16} className="font-bold stroke-[1]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
