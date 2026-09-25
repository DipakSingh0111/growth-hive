"use client";

import Image from "next/image";
import { Lightbulb, Code, Pencil, BarChart3, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

const getTeamIcon = (iconName: string) => {
  const cls = "text-[#4db8ff]";
  switch (iconName) {
    case "Lightbulb":
      return <Lightbulb size={16} strokeWidth={2.2} className={cls} />;
    case "Code":
      return <Code size={16} strokeWidth={2.2} className={cls} />;
    case "Pencil":
      return <Pencil size={16} strokeWidth={2.2} className={cls} />;
    case "BarChart":
      return <BarChart3 size={16} strokeWidth={2.2} className={cls} />;
    default:
      return null;
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

export default function Team() {
  const typedData = data as GrowthHiveData;
  const { team } = typedData;

  return (
    <section className="bg-[#000b1e] text-white py-14 md:py-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 md:px-8"
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center text-center mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-[#3BA9F4]" />
            <span className="text-[#3BA9F4] font-semibold text-sm tracking-widest uppercase">
              {team.badge}
            </span>
            <span className="h-px w-10 bg-[#3BA9F4]" />
          </div>
          <h2 className="text-3xl md:text-[2.5rem] font-bold leading-tight mb-3 max-w-3xl whitespace-pre-line">
            {team.heading.main}
            <span className="text-[#3BA9F4]">{team.heading.highlight}</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl">
            {team.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {team.members.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="relative bg-[#02162e] border border-[#1a4d7c] rounded-2xl px-5 pt-9 pb-7 flex flex-col items-center text-center h-full"
            >
              {/* Icon  */}
              <div className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-[#02162e] border border-[#3BA9F4] flex items-center justify-center shadow-[0_0_10px_rgba(59,169,244,0.35)]">
                {getTeamIcon(member.icon)}
              </div>

              {/* Avatar */}
              <div className="relative mb-5 mt-1 flex items-center justify-center w-[120px] h-[120px]">
                <div
                  className="absolute inset-0 rounded-full bg-[#1a8cff]/50 blur-[12px] scale-110"
                  aria-hidden
                />
                <div
                  className="absolute inset-[6px] rounded-full bg-[#1a8cff] shadow-[0_0_24px_8px_rgba(26,140,255,0.5)]"
                  aria-hidden
                />

                {/* Perfect circle photo */}
                <div className="relative z-10 w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-[#3BA9F4]/40">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover object-center rounded-full"
                  />
                </div>
              </div>

              <h3 className="text-[17px] font-semibold text-white mb-1">
                {member.name}
              </h3>

              <span className="text-[#3BA9F4] text-[13px] font-medium mb-2">
                {member.role}
              </span>
              <span className="block w-7 h-[2px] bg-[#3BA9F4] rounded-full mb-3" />

              <p className="text-white/75 text-[13px] leading-relaxed mb-6 flex-1">
                {member.desc}
              </p>
              <button
                type="button"
                className="mt-auto inline-flex items-center gap-2 border border-[#2a649c] text-white text-[13px] font-medium px-5 py-2 rounded-full hover:border-[#3BA9F4] transition-colors"
              >
                Get to Know {member.gender}
                <ArrowRight size={14} className="text-[#3BA9F4]" />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
