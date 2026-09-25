import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import data from "@/data/growthHive.json";

export default function IndustriesPage() {
  const { hero, content } = data.industriesPage;

  return (
    <main className="min-h-screen bg-[#f8f9fa]">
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

      {/* Main Content Section */}
      <section className="pt-12 md:pt-16 pb-20 md:pb-28 px-4 md:px-8 max-w-[85rem] mx-auto text-center">
        {/* Section Header */}
        <div className="mb-16 max-w-4xl mx-auto flex flex-col items-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-[#3BA9F4] w-16" />
            <span className="text-[#3BA9F4] text-[14px] font-bold tracking-widest uppercase">
              {content.badge}
            </span>
            <div className="h-px bg-[#3BA9F4] w-16" />
          </div>

          <h2 className="text-[#000b1e] text-[2.5rem] md:text-[3rem] lg:text-[3.25rem] font-black leading-tight mb-5 md:whitespace-nowrap">
            {content.heading.main}
            <span className="text-[#3BA9F4]">{content.heading.highlight}</span>
          </h2>

          <p className="text-[#5a7184] text-[15px] md:text-[16px] max-w-4xl mx-auto leading-relaxed">
            {content.description}
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.industries.map((industry, index) => {
            const IconComponent =
              (Icons as any)[industry.icon] || Icons.HelpCircle;

            return (
              <div
                key={index}
                className="bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col text-left group"
              >
                {/* Image Container */}
                <div className="relative h-[200px] w-full mb-6">
                  <div className="absolute inset-0 overflow-hidden">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      unoptimized
                    />
                  </div>

                  {/* Floating Icon */}
                  <div className="absolute -bottom-8 left-6 w-16 h-16 bg-[#3BA9F4] text-white rounded-full flex items-center justify-center border-[4px] border-white z-10">
                    <IconComponent size={24} strokeWidth={2.5} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="px-8 pb-8 flex-1 flex flex-col pt-2">
                  <h3 className="text-[20px] font-bold text-[#000b1e] mb-3 group-hover:text-[#3BA9F4] transition-colors">
                    {industry.title}
                  </h3>
                  <p className="text-[#5a7184] text-[14px] leading-relaxed mb-6 flex-1">
                    {industry.description}
                  </p>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex items-center gap-2 text-[#3BA9F4] font-bold text-[14px] group/link"
                  >
                    {content.viewDetailsText}
                    <div className="w-8 h-8 rounded-full bg-[#f2f8ff] flex items-center justify-center group-hover/link:bg-[#3BA9F4] group-hover/link:text-white transition-colors">
                      <ArrowRight size={16} strokeWidth={3} />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
