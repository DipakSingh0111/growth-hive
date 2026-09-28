"use client";

import Image from "next/image";
import Link from "next/link";
import { Lightbulb, Code, Pencil, BarChart3, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { site, type TeamData, type SectionProps } from "@/data";

const getTeamIcon = (iconName: string) => {
  const cls = "text-[#4db8ff] size-3.5 sm:size-4";
  switch (iconName) {
    case "Lightbulb":
      return <Lightbulb strokeWidth={2.2} className={cls} />;
    case "Code":
      return <Code strokeWidth={2.2} className={cls} />;
    case "Pencil":
      return <Pencil strokeWidth={2.2} className={cls} />;
    case "BarChart":
      return <BarChart3 strokeWidth={2.2} className={cls} />;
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

const memberSlug = (member: { slug?: string; name: string }) =>
  member.slug ||
  member.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function Team({
  data,
  className,
}: SectionProps<TeamData> = {}) {
  const team = data ?? site.team;

  return (
    <section
      className={`bg-[#000b1e] text-white pt-8 sm:pt-10 md:pt-12 pb-10 sm:pb-12 md:pb-16 ${className ?? ""}`.trim()}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8"
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center text-center mb-8 sm:mb-10 md:mb-12"
        >
          <div className="flex items-center gap-2.5 sm:gap-3 mb-3">
            <span className="h-px w-8 sm:w-10 bg-[#3BA9F4]" />
            <span className="text-[#3BA9F4] font-semibold text-xs sm:text-sm tracking-widest uppercase whitespace-nowrap">
              {team.badge}
            </span>
            <span className="h-px w-8 sm:w-10 bg-[#3BA9F4]" />
          </div>

          <h2 className="text-[1.65rem] sm:text-3xl md:text-[2.5rem] font-bold leading-[1.25] mb-3 max-w-3xl px-1">
            <span className="whitespace-normal md:whitespace-pre-line">
              {team.heading.main}
            </span>
            <span className="text-[#3BA9F4]">{team.heading.highlight}</span>
          </h2>

          <p className="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed px-1">
            {team.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {team.members.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="relative bg-[#02162e] border border-[#1a4d7c] rounded-xl sm:rounded-2xl px-4 sm:px-5 pt-8 sm:pt-9 pb-6 sm:pb-7 flex flex-col items-center text-center h-full"
            >
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 size-9 sm:size-10 rounded-full bg-[#02162e] border border-[#3BA9F4] flex items-center justify-center shadow-[0_0_10px_rgba(59,169,244,0.35)]">
                {getTeamIcon(member.icon)}
              </div>

              <div className="relative mb-4 sm:mb-5 mt-1 flex items-center justify-center size-[110px] sm:size-[120px]">
                <div
                  className="absolute inset-0 rounded-full bg-[#1a8cff]/50 blur-[12px] scale-110"
                  aria-hidden
                />
                <div
                  className="absolute inset-[6px] rounded-full bg-[#1a8cff] shadow-[0_0_24px_8px_rgba(26,140,255,0.5)]"
                  aria-hidden
                />

                <div className="relative z-10 size-[90px] sm:size-[100px] rounded-full overflow-hidden border-2 border-[#3BA9F4]/40">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>
              </div>

              <h3 className="text-base sm:text-[17px] font-semibold text-white mb-1">
                {member.name}
              </h3>

              <span className="text-[#3BA9F4] text-xs sm:text-[13px] font-medium mb-2">
                {member.role}
              </span>
              <span className="block w-7 h-[2px] bg-[#3BA9F4] rounded-full mb-3" />

              <p className="text-white/75 text-[13px] leading-relaxed mb-5 sm:mb-6 flex-1 px-1">
                {member.desc}
              </p>

              <Link
                href={`/team/${memberSlug(member)}`}
                className="mt-auto inline-flex items-center justify-center gap-2 border border-[#2a649c] text-white text-xs sm:text-[13px] font-medium px-4 sm:px-5 py-2 rounded-full hover:border-[#3BA9F4] transition-colors w-full sm:w-auto max-w-[220px]"
              >
                Get to Know {member.gender}
                <ArrowRight size={14} className="text-[#3BA9F4] shrink-0" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
