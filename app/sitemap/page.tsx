import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import data from "@/data/dataMapper";
import PageBanner from "@/components/common/PageBanner";

export default function SitemapPage() {
  const { hero, content } = data.sitemapPage;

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
          { label: hero.breadcrumb[1] },
        ]}
      />

      {/* Main Content */}
      <section className="pt-20 pb-28 px-4 md:px-8 max-w-[85rem] mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 text-center flex flex-col items-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-[#3BA9F4] w-16" />
            <span className="text-[#3BA9F4] text-[14px] font-bold tracking-widest uppercase">
              {content.badge}
            </span>
            <div className="h-px bg-[#3BA9F4] w-16" />
          </div>

          <h2 className="text-[2.5rem] md:text-[3.25rem] font-black text-[#000b1e] leading-tight mb-4">
            {content.headingMain}
            <span className="text-[#3BA9F4]">{content.headingHighlight}</span>
          </h2>
          
          <p className="text-[#5a7184] text-[15.5px] max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>

        {/* Disclaimer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.cards.map((card: any, idx: number) => (
            <div key={idx} className="flex flex-col h-full rounded-[24px] overflow-hidden shadow-lg shadow-gray-200/50">
              {/* Top Header */}
              <div className="bg-[#f0f8ff] py-6 px-6 flex items-center justify-center text-center">
                <h3 className="text-[#001f3f] text-[1.25rem] font-bold">
                  {card.title}
                </h3>
              </div>
              
              {/* Bottom Content */}
              <div className="bg-[#001f3f] flex-1 p-8 flex flex-col">
                <p className="text-gray-300 text-[14px] leading-relaxed mb-6">
                  {card.description}
                </p>

                <div className="w-full h-px bg-[#1a3a5c] mb-6" />

                <ul className="space-y-4 flex-1">
                  {card.bullets.map((bullet: string, bIdx: number) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-[#3BA9F4] flex-shrink-0 mt-0.5" />
                      <span className="text-[#a1b8d1] text-[13.5px] leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </section>
    </main>
  );
}
