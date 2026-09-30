import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { site } from "@/data";
import PageBanner from "@/components/common/PageBanner";

export default function TeamPage() {
  const { hero, content } = site.teamPage;

  return (
    <main className="min-h-screen bg-white">
      <PageBanner
        title={
          <>
            {hero.titleMain}
            <span className="text-[#0099ff]">{hero.titleHighlight}</span>
          </>
        }
        breadcrumbs={[
          { label: hero.breadcrumb[0], href: "/" },
          { label: "About", href: "/about" },
          { label: hero.breadcrumb[1] },
        ]}
      />

      {/* Main Team Section */}
      <section className="py-8 sm:py-10 md:py-12 sm: md: sm: md: sm: md: px-4 sm:px-6 md:px-8 max-w-[85rem] mx-auto text-center">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto flex flex-col items-center">
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 mb-3 sm:mb-4">
            <div className="h-px bg-[#3BA9F4] w-8 sm:w-12 md:w-16" />
            <span className="text-[#3BA9F4] text-xs sm:text-[14px] font-bold tracking-widest uppercase whitespace-nowrap">
              {content.badge}
            </span>
            <div className="h-px bg-[#3BA9F4] w-8 sm:w-12 md:w-16" />
          </div>

          <h2 className="text-[#000b1e] text-[1.65rem] sm:text-3xl md:text-[2.5rem] lg:text-[3.25rem] font-black leading-[1.25] mb-3 sm:mb-5 px-1 xl:whitespace-nowrap">
            {content.heading.main}
            <span className="text-[#3BA9F4]">{content.heading.highlight}</span>
          </h2>

          <p className="text-[#5a7184] text-sm sm:text-[15px] md:text-[16px] max-w-2xl mx-auto leading-relaxed px-1">
            {content.description}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {content.members.map((member, index) => {
            const IconComponent =
              (Icons as any)[member.icon] || Icons.HelpCircle;

            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-100 rounded-xl sm:rounded-[20px] px-4 sm:px-6 pt-8 sm:pt-10 pb-6 sm:pb-8 flex flex-col items-center text-center h-full transition-all duration-300 hover:bg-[#001f3f] hover:border-[#001f3f] hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              >
                {/* Floating Icon */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 size-11 sm:size-14 rounded-full bg-[#f0f8ff] group-hover:bg-[#3ba9f4]/20 flex items-center justify-center transition-colors">
                  <IconComponent
                    size={20}
                    strokeWidth={2.5}
                    className="text-[#3BA9F4] group-hover:text-white transition-colors sm:w-6 sm:h-6"
                  />
                </div>

                {/* Avatar */}
                <div className="relative mb-4 sm:mb-6">
                  <div className="size-[96px] sm:size-[110px] rounded-full overflow-hidden border-[3px] border-white shadow-lg ring-2 ring-[#e6f0ff] group-hover:ring-[#3BA9F4]/30 transition-all">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={110}
                      height={110}
                      className="w-full h-full object-cover object-top"
                      unoptimized
                    />
                  </div>
                </div>

                <h3 className="text-base sm:text-[18px] font-bold text-[#000b1e] group-hover:text-white transition-colors mb-1">
                  {member.name}
                </h3>

                <span className="text-[#3BA9F4] text-xs sm:text-[14px] font-bold mb-3 sm:mb-4">
                  {member.role}
                </span>

                <p className="text-[#5a7184] group-hover:text-gray-300 text-[13px] sm:text-[14px] leading-relaxed mb-6 sm:mb-8 flex-1 transition-colors px-1">
                  {member.desc}
                </p>

                <Link
                  href={`/team/${member.slug}`}
                  className="mt-auto group/btn w-full sm:w-auto max-w-[240px]"
                >
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 border border-[#3BA9F4] text-[#000b1e] group-hover:text-white group-hover:bg-[#3BA9F4] text-xs sm:text-[14px] font-bold px-5 sm:px-6 py-2.5 rounded-full transition-colors cursor-pointer w-full"
                  >
                    {content.getToKnowText} {member.gender}
                    <ArrowRight
                      size={16}
                      strokeWidth={3}
                      className="text-[#3BA9F4] group-hover:text-white transition-colors shrink-0"
                    />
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
