"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function WhyChooseUsSection() {
  const typedData = data as GrowthHiveData;
  const whyChooseUs = typedData.whyChooseUs;

  if (!whyChooseUs) return null;

  return (
    <section className="bg-white py-10 md:py-12 overflow-hidden">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8">
        {/* Left text + right why-choose image */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10 mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[38%] flex flex-col justify-center"
          >
            <div className="h-[3px] w-10 bg-[#2f8fff] mb-3 rounded-full" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0a1f3d] leading-tight mb-3">
              {whyChooseUs.heading.main}
              <span className="text-[#2f8fff]">
                {whyChooseUs.heading.highlight}
              </span>
            </h2>
            <p className="text-[#4a5a70] text-base md:text-lg leading-relaxed max-w-sm">
              {whyChooseUs.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[62%] relative"
          >
            <div className="relative w-full max-w-2xl ml-auto">
              {/* Soft faded blue glow — behind only, not on the photo */}
              <div
                className="pointer-events-none absolute -z-0 -inset-2 bg-[#d6eaff]/40 blur-xl rounded-[2rem]"
                aria-hidden
              />

              <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_12px_32px_rgba(47,143,255,0.12)] ring-1 ring-[#c8ddf5]/70">
                <Image
                  src={whyChooseUs.image.src}
                  alt={whyChooseUs.image.alt || "Why Choose Us"}
                  width={1600}
                  height={900}
                  quality={95}
                  className="w-full h-[200px] sm:h-[240px] md:h-[280px] lg:h-[300px] object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 700px"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyChooseUs.features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08 }}
              className="bg-white border border-[#c8ddf5] rounded-[14px] px-6 py-8 flex flex-col items-center text-center h-full shadow-[0_12px_32px_rgba(80,140,220,0.12)] hover:shadow-[0_14px_36px_rgba(80,140,220,0.16)] transition-shadow duration-300"
            >
              <div className="w-[72px] h-[72px] rounded-full bg-[#eaf2fb] flex items-center justify-center mb-5 shrink-0">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={44}
                  height={44}
                  className="w-11 h-11 object-contain bg-transparent"
                />
              </div>
              <h3 className="text-[17px] md:text-lg font-bold text-[#0a1f3d] mb-2.5 leading-snug">
                {feature.title}
              </h3>
              <p className="text-[#4a5a70] leading-relaxed text-[13px] md:text-sm mb-6 flex-1 max-w-[220px]">
                {feature.description}
              </p>
              <div className="h-[4px] w-11 bg-[#2f8fff] rounded-full mt-auto" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
