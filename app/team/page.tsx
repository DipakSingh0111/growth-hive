import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import data from "@/data/growthHive.json";

export default function TeamPage() {
  const { hero, content } = data.teamPage;

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#002b55] text-white pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#001a33]/50 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-1 bg-[#3BA9F4] mb-6 rounded-full" />
          
          <h1 className="text-4xl md:text-[3.5rem] font-black tracking-tight mb-8">
            {hero.titleMain}<span className="text-[#3BA9F4]">{hero.titleHighlight}</span>
          </h1>

          <div className="flex items-center gap-2 text-[15px] font-medium">
            <Link href="/" className="hover:text-[#3BA9F4] transition-colors">
              {hero.breadcrumb[0]}
            </Link>
            <ChevronRight size={16} strokeWidth={3} className="text-white" />
            <span className="text-[#3BA9F4]">{hero.breadcrumb[1]}</span>
          </div>
        </div>
      </section>

      {/* Main Team Section */}
      <section className="pt-12 md:pt-16 pb-20 md:pb-28 px-4 md:px-8 max-w-[85rem] mx-auto text-center">
        
        {/* Section Header */}
        <div className="mb-12 max-w-4xl mx-auto flex flex-col items-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-[#3BA9F4] w-16" />
            <span className="text-[#3BA9F4] text-[14px] font-bold tracking-widest uppercase">
              {content.badge}
            </span>
            <div className="h-px bg-[#3BA9F4] w-16" />
          </div>

          <h2 className="text-[#000b1e] text-[2.5rem] md:text-[3.25rem] font-black leading-tight mb-5 md:whitespace-nowrap">
            {content.heading.main}
            <span className="text-[#3BA9F4]">{content.heading.highlight}</span>
          </h2>
          
          <p className="text-[#5a7184] text-[15px] md:text-[16px] max-w-2xl mx-auto leading-relaxed">
            {content.description}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.members.map((member: any, index: number) => {
            const IconComponent = (Icons as any)[member.icon] || Icons.HelpCircle;

            return (
              <div 
                key={index}
                className="group relative bg-white border border-gray-100 rounded-[20px] px-6 pt-10 pb-8 flex flex-col items-center text-center h-full transition-all duration-300 hover:bg-[#001f3f] hover:border-[#001f3f] hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              >
                {/* Floating Icon */}
                <div className="absolute top-6 right-6 w-14 h-14 rounded-full bg-[#f0f8ff] group-hover:bg-[#3ba9f4]/20 flex items-center justify-center transition-colors">
                  <IconComponent size={24} strokeWidth={2.5} className="text-[#3BA9F4] group-hover:text-white transition-colors" />
                </div>

                {/* Avatar */}
                <div className="relative mb-6">
                  <div className="w-[110px] h-[110px] rounded-full overflow-hidden border-[3px] border-white shadow-lg ring-2 ring-[#e6f0ff] group-hover:ring-[#3BA9F4]/30 transition-all">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={110}
                      height={110}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                </div>

                <h3 className="text-[18px] font-bold text-[#000b1e] group-hover:text-white transition-colors mb-1">
                  {member.name}
                </h3>

                <span className="text-[#3BA9F4] text-[14px] font-bold mb-4">
                  {member.role}
                </span>

                <p className="text-[#5a7184] group-hover:text-gray-300 text-[14px] leading-relaxed mb-8 flex-1 transition-colors">
                  {member.desc}
                </p>

                <Link href={`/team/${member.slug}`} className="mt-auto group/btn">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 border border-[#3BA9F4] text-[#000b1e] group-hover:text-white group-hover:bg-[#3BA9F4] text-[14px] font-bold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    {content.getToKnowText} {member.gender}
                    <ArrowRight size={16} strokeWidth={3} className="text-[#3BA9F4] group-hover:text-white transition-colors" />
                  </button>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
