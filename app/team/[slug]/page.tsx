import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import * as Icons from "lucide-react";
import data from "@/data/growthHive.json";
import { notFound } from "next/navigation";
import ScrollToTop from "@/components/common/ScrollToTop";

export async function generateStaticParams() {
  return data.teamPage.content.members.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamDetailPage({ params }: { params: { slug: string } }) {
  const slug = (await params).slug;
  const member = data.teamPage.content.members.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const { details } = member;

  return (
    <main className="min-h-screen bg-white">
      <ScrollToTop />
      {/* Hero Section */}
      <section className="bg-[#002b55] text-white pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#001a33]/50 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-1 bg-[#3BA9F4] mb-6 rounded-full" />
          
          <h1 className="text-4xl md:text-[3.5rem] font-black tracking-tight mb-8">
            {data.teamPage.detailHero.titleMain}<span className="text-[#3BA9F4]">{data.teamPage.detailHero.titleHighlight}</span>
          </h1>

          <div className="flex items-center gap-2 text-[15px] font-medium">
            <Link href="/" className="hover:text-[#3BA9F4] transition-colors">
              {data.teamPage.detailHero.breadcrumbHome}
            </Link>
            <ChevronRight size={16} strokeWidth={3} className="text-white" />
            <Link href="/team" className="hover:text-[#3BA9F4] transition-colors">
              {data.teamPage.detailHero.breadcrumbTeam}
            </Link>
            <ChevronRight size={16} strokeWidth={3} className="text-white" />
            <span className="text-[#3BA9F4]">{member.name}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pt-12 pb-16 max-w-[75rem] mx-auto px-4 md:px-8">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-16 mb-8">
          
          {/* Left Info Column */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-[3rem] md:text-[4rem] font-black text-[#000b1e] leading-none mb-2">
              {member.firstName} <span className="text-[#3BA9F4]">{member.lastName}</span>
            </h2>
            <div className="flex items-center gap-2 text-[1.25rem] text-[#000b1e] font-medium mb-8">
              <span className="text-[#3BA9F4] text-[1.5rem]">/</span> {member.role}
            </div>

            <div className="h-px bg-gray-200 w-full mb-8 relative">
              <div className="absolute left-0 top-0 h-full w-16 bg-[#3BA9F4]" />
            </div>

            <p className="text-[#5a7184] text-[15.5px] leading-relaxed mb-10">
              {details.bio}
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8">
              {details.contact.map((item: any, i: number) => {
                const IconComp = (Icons as any)[item.icon] || Icons.Info;
                // Add border bottom for the first 4 items (rows 1 and 2 in a 3-row, 2-col grid)
                const isLastRow = i >= details.contact.length - 2;
                return (
                  <div 
                    key={i} 
                    className={`flex items-center gap-5 py-5 ${isLastRow ? '' : 'border-b border-gray-200'}`}
                  >
                    <div className="w-14 h-14 rounded-full bg-[#e1f0ff] flex flex-shrink-0 items-center justify-center">
                      <IconComp size={24} strokeWidth={2} className="text-[#000b1e]" />
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-[#000b1e] mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-[14px] text-[#5a7184]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:w-1/2">
            <div className="relative rounded-[24px] overflow-hidden bg-[#001f3f] aspect-[4/5] md:aspect-auto md:h-[600px] w-full max-w-[500px] mx-auto shadow-2xl">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover opacity-90 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                unoptimized
              />
              <div className="absolute top-0 right-0 h-full w-[50px] bg-[#3BA9F4] rounded-l-[16px] flex items-center justify-center pointer-events-none">
                <span className="text-white text-[13px] font-bold tracking-[0.2em] whitespace-nowrap -rotate-90">
                  {details.experienceBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row pt-6 mt-6 border-t border-gray-100 relative">
          
          {/* About Me */}
          <div className="lg:w-1/2 lg:pr-16 lg:border-r lg:border-gray-200 mb-12 lg:mb-0">
            <h3 className="text-[2rem] font-bold text-[#000b1e] mb-4">
              {data.teamPage.detailHero.aboutMain}<span className="text-[#3BA9F4]">{data.teamPage.detailHero.aboutHighlight}</span>
            </h3>
            <p className="text-[#5a7184] text-[15px] leading-relaxed">
              {details.aboutMe}
            </p>
          </div>

          {/* Key Skills */}
          <div className="lg:w-1/2 lg:pl-16">
            <h3 className="text-[2rem] font-bold text-[#000b1e] mb-8">
              {data.teamPage.detailHero.skillsMain}<span className="text-[#3BA9F4]">{data.teamPage.detailHero.skillsHighlight}</span>
            </h3>
            
            <div className="space-y-6">
              {details.skills.map((skill: any, i: number) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[14px] font-bold text-[#000b1e]">
                      {skill.name}
                    </span>
                    <span className="text-[14px] font-bold text-[#000b1e]">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-blue-50 h-[6px] rounded-full relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-[#3BA9F4] rounded-full"
                      style={{ width: `${skill.percentage}%` }}
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-[#3BA9F4] rounded-full border-2 border-white shadow-sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>
    </main>
  );
}
