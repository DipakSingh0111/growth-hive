"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lightbulb, ArrowRight } from "lucide-react";
import { FaUsers, FaChartColumn } from "react-icons/fa6";
import data from "../../data/growthHive.json";
import { GrowthHiveData } from "../../types/growthHive";

const getAboutIcon = (iconName: string) => {
  switch (iconName) {
    case "Lightbulb":
      return (
        <Lightbulb className="text-[#0066ff]" size={28} strokeWidth={2.5} />
      );
    case "FaUsers":
      return <FaUsers className="text-[#0066ff]" size={26} />;
    case "FaChartColumn":
      return <FaChartColumn className="text-[#0066ff]" size={26} />;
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

export default function AboutUs() {
  const typedData = data as GrowthHiveData;
  const { aboutUs } = typedData;

  return (
    <section className="bg-white py-14 md:py-16 overflow-hidden">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 md:px-8 flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-14"
      >
        {/* Left: height matches right content (top + bottom equal) */}
        <motion.div
          variants={fadeLeft}
          className="w-full lg:w-[48%] relative self-stretch flex"
        >
          <div className="relative w-full h-full min-h-[300px] aspect-[4/5] lg:aspect-auto lg:min-h-full">
            {/* bg.png — fills same height */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/masking/mask-bg.png"
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
            />

            {/* masked photo — stretches top to bottom with right column */}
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
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#0066ff] font-bold text-sm tracking-[0.15em] uppercase">
              {aboutUs.badge}
            </span>
            <span className="h-px w-14 bg-[#0066ff]" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] leading-tight mb-5 whitespace-pre-line">
            {aboutUs.heading.main}
            <span className="text-[#0066ff]">{aboutUs.heading.highlight}</span>
          </h2>

          <p className="text-gray-500 text-base md:text-lg mb-8 leading-relaxed max-w-xl">
            {aboutUs.description}
          </p>

          <motion.div
            variants={staggerContainer}
            className="flex flex-col gap-6 mb-8"
          >
            {aboutUs.features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="flex items-start gap-4"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#e6f0ff] flex items-center justify-center shrink-0">
                  {getAboutIcon(feature.icon)}
                </div>
                <div className="flex flex-col pt-1">
                  <h3 className="text-lg md:text-xl font-bold text-[#001f3f] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm md:text-base leading-snug">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Link
              href={aboutUs.cta.href}
              className="inline-flex bg-[#0066ff] hover:bg-[#0052cc] text-white px-8 py-3.5 rounded-full items-center gap-3 font-semibold transition-colors text-base"
            >
              {aboutUs.cta.label}
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
