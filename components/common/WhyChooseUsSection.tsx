"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { site, type WhyChooseUsData, type SectionProps } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function WhyChooseUsSection({
  data,
  className,
  variant = "light",
}: SectionProps<WhyChooseUsData> & { variant?: "light" | "dark" } = {}) {
  const whyChooseUs = data ?? site.whyChooseUs;

  if (!whyChooseUs) return null;

  const dark = variant === "dark";

  return (
    <section
      className={`relative overflow-hidden ${
        dark
          ? "bg-gradient-to-br from-[#001a3d] via-[#002457] to-[#001633] pt-14 md:pt-20 pb-12 md:pb-14"
          : "bg-gradient-to-br from-white via-[#f7faff] to-[#eef4ff] py-10 md:py-14"
      } ${className ?? ""}`.trim()}
    >
      {dark && (
        <>
          <div className="absolute -top-32 right-[10%] w-[420px] h-[420px] bg-[#0077ff]/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 -left-20 w-[360px] h-[360px] bg-[#00b4ff]/10 rounded-full blur-[120px] pointer-events-none" />
        </>
      )}

      <div className="relative max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Left text + right why-choose image */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-0 mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="relative z-20 w-full lg:w-[42%] shrink-0 flex flex-col justify-center"
          >
            <div className={`h-[4px] w-14 md:w-16 mb-5 rounded-full ${dark ? "bg-[#1ea7ff]" : "bg-[#007aff]"}`} />
            <h2
              className={`text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl xl:text-[54px] font-extrabold leading-[1.15] mb-5 ${
                dark ? "text-white" : "text-[#071529]"
              }`}
            >
              {whyChooseUs.heading.main}
              <span className={dark ? "text-[#1ea7ff]" : "text-[#007aff]"}>
                {whyChooseUs.heading.highlight}
              </span>
            </h2>
            <p
              className={`text-base sm:text-lg lg:text-xl leading-relaxed w-full lg:max-w-[90%] font-medium ${
                dark ? "text-[#c5d4ea]" : "text-[#1f2d44]"
              }`}
            >
              {whyChooseUs.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="relative z-10 w-full lg:w-[72%] lg:-ml-[14%]"
          >
            <div className="relative w-full">
              <div
                className={`absolute top-[4%] bottom-[8%] left-[30%] lg:left-[42%] right-[22%] rounded-full pointer-events-none ${
                  dark ? "bg-[#0a84ff]/25 blur-[80px]" : "bg-[#e3eeff] blur-[2px]"
                }`}
              />
              <div className="relative w-full aspect-[556/313] lg:aspect-[796/313] overflow-hidden">
                <Image
                  src={whyChooseUs.image.src}
                  alt={whyChooseUs.image.alt || "Why Choose Us"}
                  fill
                  quality={100}
                  className="object-cover object-right"
                  sizes="(max-width: 1024px) 100vw, 900px"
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
              className={`rounded-[14px] px-6 py-8 flex flex-col items-center text-center h-full transition-all duration-300 ${
                dark
                  ? "bg-[#0a2a5c]/40 border border-[#1e6fd9]/50 hover:border-[#1ea7ff] hover:bg-[#0a2a5c]/70 hover:-translate-y-1 shadow-[0_0_24px_rgba(0,120,255,0.12)]"
                  : "bg-white border border-[#c8ddf5] shadow-[0_12px_32px_rgba(80,140,220,0.12)] hover:shadow-[0_14px_36px_rgba(80,140,220,0.16)]"
              }`}
            >
              <div
                className={`w-[72px] h-[72px] rounded-full flex items-center justify-center mb-5 shrink-0 ${
                  dark
                    ? "bg-[#0d3a7a] border border-[#1ea7ff]/60 shadow-[0_0_20px_rgba(30,167,255,0.35)]"
                    : "bg-[#eaf2fb]"
                }`}
              >
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={44}
                  height={44}
                  className={`w-11 h-11 object-contain bg-transparent ${dark ? "brightness-0 invert" : ""}`}
                />
              </div>
              <h3
                className={`text-[17px] md:text-lg font-bold mb-2.5 leading-snug ${
                  dark ? "text-white" : "text-[#0a1f3d]"
                }`}
              >
                {feature.title}
              </h3>
              <p
                className={`leading-relaxed text-[13px] md:text-sm mb-6 flex-1 max-w-[280px] lg:max-w-[220px] ${
                  dark ? "text-[#b3c4dd]" : "text-[#4a5a70]"
                }`}
              >
                {feature.description}
              </p>
              <div className={`h-[4px] w-11 rounded-full mt-auto ${dark ? "bg-[#1ea7ff]" : "bg-[#2f8fff]"}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
