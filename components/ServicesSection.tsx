"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";
import { TbHandClick, TbSeo, TbChartBar } from "react-icons/tb";
import { HiOutlineSpeakerphone, HiOutlineMail } from "react-icons/hi";
import { BsArrowRight } from "react-icons/bs";
import { site, type ServicesData, type SectionProps } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function getIconComponent(iconName: string, size = 24) {
  switch (iconName) {
    case "TbHandClick":
      return <TbHandClick size={size} />;
    case "TbSeo":
      return <TbSeo size={size} />;
    case "FaCode":
      return <FaCode size={size} />;
    case "HiOutlineSpeakerphone":
      return <HiOutlineSpeakerphone size={size} />;
    case "HiOutlineMail":
      return <HiOutlineMail size={size} />;
    case "TbChartBar":
      return <TbChartBar size={size} />;
    default:
      return <TbHandClick size={size} />;
  }
}

export default function ServicesSection({
  data,
  className,
}: SectionProps<ServicesData> = {}) {
  const services = data ?? site.services;

  if (!services) return null;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-white sm: md: sm: md: ${className ??""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16 px-1">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <span className="h-px sm:h-[2px] w-6 sm:w-10 md:w-12 bg-[#0099ff] shrink-0" />
            <span className="text-[#0099ff] font-bold text-[11px] sm:text-sm tracking-[0.12em] sm:tracking-[0.15em] uppercase whitespace-nowrap">
              {services.badge}
            </span>
            <span className="h-px sm:h-[2px] w-6 sm:w-10 md:w-12 bg-[#0099ff] shrink-0" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] leading-[1.2] mb-3 sm:mb-5">
            <span className="inline">{services.heading.main.trimEnd()} </span>
            <span className="text-[#0099ff]">{services.heading.highlight}</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl sm:max-w-2xl mx-auto">
            {services.description}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {services.list.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl sm:rounded-2xl border border-[#d6eaff] shadow-[0_8px_24px_rgba(0,102,255,0.06)] overflow-hidden flex flex-col group hover:shadow-[0_12px_36px_rgba(0,102,255,0.12)] transition-shadow duration-300"
            >
              <div className="relative w-full h-44 sm:h-[200px] md:h-[220px] overflow-hidden">
                <Image
                  src={service.image || "/images/placeholder.jpg"}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute top-0 right-0 bg-[#0099ff] size-14 sm:w-[72px] sm:h-[72px] md:w-[84px] md:h-[84px] rounded-bl-[1.75rem] sm:rounded-bl-[2.5rem] flex items-center justify-center text-white z-10 shadow-[0_8px_16px_rgba(0,153,255,0.3)] border-l-2 border-b-2 sm:border-l-4 sm:border-b-4 border-white">
                  <span className="sm:hidden">{getIconComponent(service.icon, 20)}</span>
                  <span className="hidden sm:inline-flex">
                    {getIconComponent(service.icon, 28)}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-1">
                <h3 className="text-[#001f3f] font-extrabold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed mb-5 sm:mb-6 flex-1">
                  {service.description}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#0099ff] text-[#0099ff] font-bold text-sm hover:text-white hover:bg-[#0099ff] px-5 py-2 rounded-full transition-all duration-300 mt-auto w-fit shadow-sm"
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
