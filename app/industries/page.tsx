import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import data from "@/data/dataMapper";
import PageBanner from "@/components/common/PageBanner";

export default function IndustriesPage() {
  const { hero, content } = data.industriesPage;

  return (
    <main className="min-h-screen bg-[#f8f9fa]">
      <PageBanner
        title={
          <>
            {hero.titleMain}
            <span className="text-[#0099ff]">{hero.titleHighlight}</span>
          </>
        }
        breadcrumbs={[
          { label: hero.breadcrumb[0], href: "/" },
          { label: hero.breadcrumb[1] },
        ]}
      />

      {/* Main Content */}
      <section className="pt-8 sm:pt-12 md:pt-16 pb-14 sm:pb-20 md:pb-28 px-4 sm:px-6 md:px-8 max-w-[85rem] mx-auto text-center">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 md:mb-16 max-w-4xl mx-auto flex flex-col items-center px-1">
          <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
            <div className="h-px bg-[#3BA9F4] w-6 sm:w-10 md:w-16 shrink-0" />
            <span className="text-[#3BA9F4] text-[11px] sm:text-[14px] font-bold tracking-[0.12em] sm:tracking-widest uppercase whitespace-nowrap">
              {content.badge}
            </span>
            <div className="h-px bg-[#3BA9F4] w-6 sm:w-10 md:w-16 shrink-0" />
          </div>

          <h2 className="text-[#000b1e] text-2xl sm:text-3xl md:text-[3rem] lg:text-[3.25rem] font-black leading-[1.2] mb-3 sm:mb-5 lg:whitespace-nowrap">
            {content.heading.main}
            <span className="text-[#3BA9F4]">{content.heading.highlight}</span>
          </h2>

          <p className="text-[#5a7184] text-sm sm:text-[15px] md:text-[16px] max-w-xl sm:max-w-3xl md:max-w-4xl mx-auto leading-relaxed">
            {content.description}
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {content.industries.map((industry: any, index: any) => {
            const IconComponent =
              (Icons as any)[industry.icon] || Icons.HelpCircle;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl sm:rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col text-left group"
              >
                <div className="relative h-44 sm:h-[200px] w-full mb-5 sm:mb-6">
                  <div className="absolute inset-0 overflow-hidden">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      unoptimized
                    />
                  </div>

                  <div className="absolute -bottom-6 sm:-bottom-8 left-5 sm:left-6 size-12 sm:size-16 bg-[#3BA9F4] text-white rounded-full flex items-center justify-center border-[3px] sm:border-[4px] border-white z-10">
                    <IconComponent
                      size={20}
                      strokeWidth={2.5}
                      className="sm:w-6 sm:h-6"
                    />
                  </div>
                </div>

                <div className="px-5 sm:px-6 md:px-8 pb-6 sm:pb-8 flex-1 flex flex-col pt-2">
                  <h3 className="text-lg sm:text-[20px] font-bold text-[#000b1e] mb-2 sm:mb-3 group-hover:text-[#3BA9F4] transition-colors leading-snug">
                    {industry.title}
                  </h3>
                  <p className="text-[#5a7184] text-sm leading-relaxed mb-5 sm:mb-6 flex-1">
                    {industry.description}
                  </p>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex items-center gap-2 text-[#3BA9F4] font-bold text-sm group/link"
                  >
                    {content.viewDetailsText}
                    <div className="size-8 rounded-full bg-[#f2f8ff] flex items-center justify-center group-hover/link:bg-[#3BA9F4] group-hover/link:text-white transition-colors">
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
