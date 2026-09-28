"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BarChart2,
  Search,
  Megaphone,
  Target,
  FileText,
  Heart,
} from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { site, type HeroBannerData, type SectionProps } from "@/data";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

const getFeatureIcon = (
  iconName: string,
  className: string,
  size: number,
  strokeWidth: number
) => {
  switch (iconName) {
    case "Search":
      return <Search className={className} size={size} strokeWidth={strokeWidth} />;
    case "Megaphone":
      return <Megaphone className={className} size={size} strokeWidth={strokeWidth} />;
    case "Target":
      return <Target className={className} size={size} strokeWidth={strokeWidth} />;
    case "FileText":
      return <FileText className={className} size={size} strokeWidth={strokeWidth} />;
    default:
      return null;
  }
};

const fadeInUp = {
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

export default function HeroBanner({
  data,
  className,
}: SectionProps<HeroBannerData> = {}) {
  const heroBanner = data ?? site.heroBanner;

  return (
    <section
      className={`bg-[#001f3f] text-white pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 md:pb-20 overflow-hidden border-t border-[#003b70]/30 ${className ?? ""}`.trim()}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-12"
      >
        {/* Left Content */}
        <motion.div
          variants={fadeInUp}
          className="w-full lg:w-[55%] flex flex-col items-start z-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#003b70]/50 border border-[#0099ff]/20 rounded-full px-3 sm:px-4 py-1.5 mb-5 sm:mb-7 md:mb-8 text-xs sm:text-sm">
            <BarChart2 size={14} className="text-[#0099ff] shrink-0 sm:w-4 sm:h-4" />
            <span className="text-gray-200 font-medium whitespace-normal sm:whitespace-nowrap">
              {heroBanner.badge}
            </span>
          </div>

          <h1 className="text-[1.75rem] leading-[1.2] sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold mb-4 sm:mb-6 tracking-tight">
            <span className="whitespace-normal md:whitespace-pre-line">
              {heroBanner.heading.main}
            </span>
            <span className="text-[#3BA9F4] relative inline-block">
              {heroBanner.heading.highlight}
              <svg
                className="absolute w-full h-2.5 sm:h-3 -bottom-0.5 sm:-bottom-1 left-0 text-[#3BA9F4]"
                viewBox="0 0 280 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8C60 3 140 2 278 7"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="text-white/90 text-sm sm:text-base md:text-lg mb-8 sm:mb-10 md:mb-12 max-w-xl leading-relaxed">
            {heroBanner.description}
          </p>

          {/* Features — 2x2 on mobile, 4 columns on tablet, divided row on lg+ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-4 gap-y-5 w-full lg:flex lg:flex-nowrap lg:items-start lg:gap-0 lg:divide-x lg:divide-white/20">
            {heroBanner.features.map((feature, index) => (
              <div
                key={index}
                className={`flex items-start gap-2 sm:gap-2.5 ${
                  index === 0
                    ? "lg:pr-5 xl:pr-6"
                    : index === heroBanner.features.length - 1
                      ? "lg:pl-5 xl:pl-6"
                      : "lg:px-5 xl:px-6"
                }`}
              >
                {getFeatureIcon(
                  feature.icon,
                  "text-[#3BA9F4] shrink-0 mt-0.5 size-6 lg:size-8",
                  28,
                  2.5
                )}
                <div className="flex flex-col min-w-0">
                  <span className="font-semibold text-xs sm:text-sm text-white leading-snug">
                    {feature.title}
                  </span>
                  <span className="text-white/70 text-[11px] sm:text-xs mt-0.5 leading-snug">
                    {feature.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Content — image */}
        <motion.div
          variants={fadeInUp}
          className="w-full lg:w-[45%] flex justify-center lg:justify-end relative mt-2 sm:mt-4 lg:mt-0"
        >
          <div className="relative w-full max-w-[20rem] sm:max-w-md md:max-w-lg lg:max-w-2xl scale-100 xl:scale-110 xl:origin-right">
            <Image
              src={heroBanner.image.src}
              alt={heroBanner.image.alt || "Hero Banner"}
              width={800}
              height={700}
              className="w-full h-auto object-contain mix-blend-lighten"
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 45vw"
            />

            {/* Top-right: Instagram */}
            <div
              className="absolute z-20 top-[6%] right-[8%] sm:right-[12%] size-9 sm:size-12 md:size-14 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg shadow-black/30 animate-[float_3s_ease-in-out_infinite]"
              style={{
                background:
                  "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
              }}
              aria-hidden
            >
              <FaInstagram className="text-white text-lg sm:text-2xl md:text-3xl" />
            </div>

            {/* Heart */}
            <div
              className="absolute z-20 top-[16%] sm:top-[18%] right-[2%] sm:right-[5%] size-8 sm:size-10 md:size-12 rounded-full bg-[#e74c3c] flex items-center justify-center shadow-lg shadow-black/30 animate-[float_3.5s_ease-in-out_infinite_0.4s]"
              aria-hidden
            >
              <Heart
                className="text-white fill-white size-3.5 sm:size-5"
                strokeWidth={0}
              />
            </div>

            {/* Google */}
            <div
              className="absolute z-20 top-[38%] sm:top-[40%] left-[4%] sm:left-[6%] size-9 sm:size-11 md:size-12 rounded-full bg-white flex items-center justify-center shadow-lg shadow-black/25 animate-[float_4s_ease-in-out_infinite_0.2s]"
              aria-hidden
            >
              <GoogleIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </div>

            {/* Facebook */}
            <div
              className="absolute z-20 top-[52%] sm:top-[54%] left-[1%] sm:left-[3%] size-9 sm:size-11 md:size-12 rounded-full bg-[#1877F2] flex items-center justify-center shadow-lg shadow-black/25 animate-[float_3.2s_ease-in-out_infinite_0.6s]"
              aria-hidden
            >
              <FaFacebookF className="text-white text-base sm:text-xl md:text-2xl" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
