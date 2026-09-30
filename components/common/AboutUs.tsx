"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lightbulb, ArrowRight } from "lucide-react";
import { FaUsers, FaChartColumn } from "react-icons/fa6";
import { site, type AboutUsData, type SectionProps } from "@/data";

const getAboutIcon = (iconName: string) => {
  switch (iconName) {
    case "Lightbulb":
      return (
        <img src="/icons/lightbulb.png" alt="Mission" className="w-8 sm:w-9 md:w-10 h-auto object-contain" />
      );
    case "FaUsers":
      return (
        <img src="/icons/people.png" alt="People" className="w-8 sm:w-9 md:w-10 h-auto object-contain" />
      );
    case "FaChartColumn":
      return (
        <img src="/icons/growth.png" alt="Approach" className="w-8 sm:w-9 md:w-10 h-auto object-contain" />
      );
    default:
      return null;
  }
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const maskStyle: React.CSSProperties = {
  WebkitMaskImage: "url(/masking/mask-shape.png)",
  maskImage: "url(/masking/mask-shape.png)",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskPosition: "center",
  maskPosition: "center",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
};

export default function AboutUs({
  data,
  className,
  showCta = true,
}: SectionProps<AboutUsData> & { showCta?: boolean } = {}) {
  const aboutUs = data ?? site.aboutUs;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-white sm: md: sm: md: overflow-hidden ${className ??""}`.trim()}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 flex flex-col lg:flex-row lg:items-stretch gap-8 sm:gap-10 lg:gap-14"
      >
        {/* Left: masked image */}
        <motion.div
          variants={fadeLeft}
          className="w-full lg:w-[48%] relative self-stretch flex"
        >
          <div className="relative w-full mx-auto max-w-md lg:max-w-none h-full min-h-[240px] sm:min-h-[280px] aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/masking/mask-bg.png"
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
            />

            <div
              className="relative w-full h-full overflow-hidden"
              style={maskStyle}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={aboutUs.image.src}
                alt={aboutUs.image.alt || "About Us"}
                className="block w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: content */}
        <motion.div
          variants={fadeRight}
          className="w-full lg:w-[52%] flex flex-col justify-start"
        >
          <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            <span className="text-[#0066ff] font-bold text-xs sm:text-sm tracking-[0.15em] uppercase">
              {aboutUs.badge}
            </span>
            <span className="h-px w-10 sm:w-14 bg-[#0066ff]" />
          </div>

          <h2 className="text-[1.65rem] sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] leading-tight mb-4 sm:mb-5">
            <span className="whitespace-normal md:whitespace-pre-line">
              {aboutUs.heading.main}
            </span>
            <span className="text-[#0066ff]">{aboutUs.heading.highlight}</span>
          </h2>

          <p className="text-gray-500 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed max-w-xl">
            {aboutUs.description}
          </p>

          <motion.div
            variants={staggerContainer}
            className="flex flex-col gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8"
          >
            {aboutUs.features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="flex items-start gap-3 sm:gap-4"
              >
                <div className="size-11 sm:size-14 md:size-16 rounded-full bg-[#e6f0ff] flex items-center justify-center shrink-0">
                  {getAboutIcon(feature.icon)}
                </div>
                <div className="flex flex-col pt-0.5 sm:pt-1 min-w-0">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#001f3f] mb-0.5 sm:mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm md:text-base leading-snug">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {showCta && (
          <motion.div variants={fadeUp} className="w-full sm:w-auto">
            <Link
              href={aboutUs.cta.href}
              className="inline-flex w-full sm:w-auto justify-center bg-[#0066ff] hover:bg-[#0052cc] text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full items-center gap-2.5 sm:gap-3 font-semibold transition-colors text-sm sm:text-base"
            >
              {aboutUs.cta.label}
              <ArrowRight size={18} className="sm:w-5 sm:h-5" />
            </Link>
          </motion.div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
