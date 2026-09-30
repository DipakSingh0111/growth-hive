"use client";
import React from "react";
import { ArrowRight, Search, Monitor } from "lucide-react";
import { FaCode } from "react-icons/fa";
import { TbHandClick, TbSeo, TbChartBar } from "react-icons/tb";
import { HiOutlineSpeakerphone, HiOutlineMail } from "react-icons/hi";
import { motion } from "framer-motion";
import { site, type ServicesData, type SectionProps } from "@/data";
import Link from "next/link";

const getServiceIcon = (iconName: string, size = 28) => {
  switch (iconName) {
    case "TbHandClick":
      return <TbHandClick className="text-white" size={size} strokeWidth={1.5} />;
    case "TbSeo":
    case "SEO_Custom":
      return (
        <div className="relative flex items-center justify-center">
          <Search className="text-white" size={size + 2} strokeWidth={2} />
          <span className="absolute text-[9px] sm:text-[10px] font-bold text-white mb-[2px] ml-[-4px]">
            SEO
          </span>
        </div>
      );
    case "FaCode":
    case "WebDev_Custom":
      return <FaCode className="text-white" size={size} />;
    case "HiOutlineSpeakerphone":
      return <HiOutlineSpeakerphone className="text-white" size={size} />;
    case "HiOutlineMail":
      return <HiOutlineMail className="text-white" size={size} />;
    case "TbChartBar":
      return <TbChartBar className="text-white" size={size} />;
    case "Monitor":
      return (
        <div className="relative flex items-center justify-center">
          <Monitor className="text-white" size={size + 2} strokeWidth={1.5} />
          <span className="absolute text-[11px] font-bold text-white mt-1">&lt;/&gt;</span>
        </div>
      );
    default:
      return <TbHandClick className="text-white" size={size} strokeWidth={1.5} />;
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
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

export default function Services({
  data,
  className,
}: SectionProps<ServicesData> = {}) {
  const services = data ?? site.services;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-[#001730] text-white sm: md: ${className ??""}`.trim()}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8"
      >
        {/* Header */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center text-center mb-8 sm:mb-12 md:mb-16"
        >
          <div className="flex items-center gap-2.5 sm:gap-4 mb-4 sm:mb-5">
            <div className="h-px w-8 sm:w-12 md:w-24 bg-gradient-to-r from-transparent to-[#0099ff]" />
            <span className="text-[#0099ff] font-bold text-xs sm:text-sm tracking-[0.15em] uppercase whitespace-nowrap">
              {services.badge}
            </span>
            <div className="h-px w-8 sm:w-12 md:w-24 bg-gradient-to-l from-transparent to-[#0099ff]" />
          </div>

          <h2 className="text-[1.65rem] sm:text-3xl md:text-[2.75rem] font-extrabold leading-[1.2] tracking-tight mb-3 sm:mb-5 max-w-4xl px-1">
            {services.heading.main}
            <span className="text-[#0099ff]">{services.heading.highlight}</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-3xl font-medium leading-relaxed px-1">
            {services.description}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {services.list.slice(0, 3).map((service, index) => (
            <motion.div
              variants={fadeUp}
              key={index}
              className="bg-[#001229] rounded-xl sm:rounded-[1rem] overflow-hidden group hover:-translate-y-1 sm:hover:-translate-y-2 transition-transform duration-300 border border-[#0055ff]/40 shadow-[0_4px_20px_rgba(0,0,0,0.2)] flex flex-col relative"
            >
              {/* Image */}
              <div className="w-full h-44 sm:h-52 md:h-[14rem] relative bg-gray-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-0 right-0 size-14 sm:size-[4.5rem] bg-gradient-to-br from-[#00bfff] to-[#0055ff] rounded-bl-[1.75rem] sm:rounded-bl-[2.5rem] flex items-center justify-center z-10 shadow-lg">
                  <span className="sm:hidden">{getServiceIcon(service.icon, 28)}</span>
                  <span className="hidden sm:inline-flex">
                    {getServiceIcon(service.icon, 38)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 md:p-7 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl md:text-[1.35rem] font-bold mb-2.5 sm:mb-4 leading-snug">
                  {service.title}
                </h3>
                <p className="text-[#94a3b8] text-sm sm:text-[15px] leading-relaxed mb-5 sm:mb-8 flex-grow">
                  {service.description}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex flex-col gap-1 w-max group/link"
                >
                  <span className="flex items-center gap-2 text-[#00bfff] font-bold text-sm sm:text-[15px] group-hover/link:text-white transition-colors">
                    Read More <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
                  </span>
                  <div className="h-[2px] w-8 bg-[#00bfff] group-hover/link:bg-white group-hover/link:w-full transition-all duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
