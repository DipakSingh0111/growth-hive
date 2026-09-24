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
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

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

const getFeatureIcon = (iconName: string, className: string, size: number, strokeWidth: number) => {
  switch (iconName) {
    case 'Search': return <Search className={className} size={size} strokeWidth={strokeWidth} />;
    case 'Megaphone': return <Megaphone className={className} size={size} strokeWidth={strokeWidth} />;
    case 'Target': return <Target className={className} size={size} strokeWidth={strokeWidth} />;
    case 'FileText': return <FileText className={className} size={size} strokeWidth={strokeWidth} />;
    default: return null;
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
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

export default function HeroBanner() {
  const typedData = data as GrowthHiveData;
  const { heroBanner } = typedData;

  return (
    <section className="bg-[#001f3f] text-white pt-12 pb-20 overflow-hidden border-t border-[#003b70]/30">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-12"
      >
        {/* Left Content */}
        <motion.div variants={fadeInUp} className="w-full lg:w-[55%] flex flex-col items-start z-10">
          <div className="flex items-center gap-2 bg-[#003b70]/50 border border-[#0099ff]/20 rounded-full px-4 py-1.5 mb-8 text-sm">
            <BarChart2 size={16} className="text-[#0099ff]" />
            <span className="text-gray-200 font-medium">
              {heroBanner.badge}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.2] mb-6 tracking-tight whitespace-pre-line">
            {heroBanner.heading.main}
            <span className="text-[#3BA9F4] relative inline-block">
              {heroBanner.heading.highlight}
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-[#3BA9F4]"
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

          <p className="text-white/90 text-base md:text-lg mb-14 max-w-xl leading-relaxed">
            {heroBanner.description}
          </p>

          <div className="flex flex-wrap md:flex-nowrap items-start w-full mt-auto divide-x divide-white/20">
            {heroBanner.features.map((feature, index) => (
              <div 
                key={index} 
                className={`flex items-start gap-2.5 pb-4 md:pb-0 ${
                  index === 0 ? 'pr-5 md:pr-6' : 
                  index === heroBanner.features.length - 1 ? 'pl-5 md:pl-6' : 
                  'px-5 md:px-6'
                }`}
              >
                {getFeatureIcon(feature.icon, "text-[#3BA9F4] shrink-0 mt-0.5", 32, 2.5)}
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-white">{feature.title}</span>
                  <span className="text-white/70 text-xs mt-0.5">{feature.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          variants={fadeInUp}
          className="w-full lg:w-[45%] flex justify-center lg:justify-end relative mt-12 lg:mt-0"
        >
          <div className="relative w-full max-w-2xl scale-110 origin-right">
            <Image
              src={heroBanner.image.src}
              alt={heroBanner.image.alt || "Hero Banner"}
              width={800}
              height={700}
              className="w-full h-auto object-contain mix-blend-lighten"
              priority
            />

            {/* Top-right: Instagram */}
            <div
              className="absolute z-20 top-[8%] right-[12%] w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center shadow-lg shadow-black/30 animate-[float_3s_ease-in-out_infinite]"
              style={{
                background:
                  "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
              }}
              aria-hidden
            >
              <FaInstagram className="text-white text-2xl md:text-3xl" />
            </div>

            {/* Top-right: Heart notification (below Instagram) */}
            <div
              className="absolute z-20 top-[18%] right-[5%] w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#e74c3c] flex items-center justify-center shadow-lg shadow-black/30 animate-[float_3.5s_ease-in-out_infinite_0.4s]"
              aria-hidden
            >
              <Heart
                className="text-white fill-white"
                size={20}
                strokeWidth={0}
              />
            </div>

            {/* Left edge: Google */}
            <div
              className="absolute z-20 top-[40%] left-[6%] w-11 h-11 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center shadow-lg shadow-black/25 animate-[float_4s_ease-in-out_infinite_0.2s]"
              aria-hidden
            >
              <GoogleIcon className="w-6 h-6 md:w-7 md:h-7" />
            </div>

            {/* Left edge: Facebook (below Google) */}
            <div
              className="absolute z-20 top-[54%] left-[3%] w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#1877F2] flex items-center justify-center shadow-lg shadow-black/25 animate-[float_3.2s_ease-in-out_infinite_0.6s]"
              aria-hidden
            >
              <FaFacebookF className="text-white text-xl md:text-2xl" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
