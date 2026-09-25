import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import data from "@/data/growthHive.json";
import { notFound } from "next/navigation";
import ScrollToTop from "@/components/common/ScrollToTop";

export async function generateStaticParams() {
  return data.industriesPage.content.industries.map((ind) => ({
    slug: ind.slug,
  }));
}

export default async function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const slug = (await params).slug;
  const industry = data.industriesPage.content.industries.find(
    (i) => i.slug === slug
  );

  if (!industry) {
    notFound();
  }

  const { detail } = industry;
  const { sidebar } = data.industriesPage;

  return (
    <main className="min-h-screen bg-white">
      <ScrollToTop />
      {/* Hero Section */}
      <section className="bg-[#002b55] text-white pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#001a33]/50 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-1 bg-[#3BA9F4] mb-6 rounded-full" />
          
          <h1 className="text-4xl md:text-[3.5rem] font-black tracking-tight mb-8">
            {data.industriesPage.detailHero.titleMain}<span className="text-[#3BA9F4]">{data.industriesPage.detailHero.titleHighlight}</span>
          </h1>

          <div className="flex items-center gap-2 text-[15px] font-medium">
            <Link href="/" className="hover:text-[#3BA9F4] transition-colors">
              {data.industriesPage.detailHero.breadcrumbHome}
            </Link>
            <ChevronRight size={16} strokeWidth={3} className="text-white" />
            <Link href="/industries" className="hover:text-[#3BA9F4] transition-colors">
              {data.industriesPage.detailHero.breadcrumbIndustries}
            </Link>
            <ChevronRight size={16} strokeWidth={3} className="text-white" />
            <span className="text-[#3BA9F4]">{industry.title}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-[85rem] mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Sidebar */}
          <div className="lg:w-[30%] space-y-10">
            {/* All Industries List */}
            <div className="bg-[#f8f9fa] rounded-[20px] p-6">
              <h3 className="text-[18px] font-bold text-[#000b1e] mb-4 pb-4 border-b border-gray-200">
                {sidebar.title}
              </h3>
              <ul className="space-y-1">
                {data.industriesPage.content.industries.map((ind, i) => {
                  const isActive = ind.slug === slug;
                  return (
                    <li key={i}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className={`block px-4 py-2.5 rounded-xl font-medium transition-all duration-200 text-[14.5px] ${
                          isActive
                            ? "bg-[#0066ff] text-white shadow-md shadow-blue-500/20"
                            : "text-[#5a7184] hover:bg-[#e6f0ff] hover:text-[#0066ff]"
                        }`}
                      >
                        {ind.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Opening Hours */}
            <div className="bg-[#f8f9fa] rounded-[20px] p-6">
              <h3 className="text-[18px] font-bold text-[#000b1e] mb-4 pb-4 border-b border-gray-200">
                {sidebar.openingHours.title}
              </h3>
              <div className="space-y-4 mb-6">
                {sidebar.openingHours.schedule.map((item: any, i: number) => (
                  <div key={i}>
                    <h5 className="text-[#000b1e] font-bold text-[14px]">
                      {item.days}
                    </h5>
                    <p className="text-[#5a7184] text-[13px]">{item.hours}</p>
                  </div>
                ))}
              </div>
              <Link
                href={sidebar.openingHours.buttonLink}
                className="block w-full text-center bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium py-3 rounded-lg transition-colors text-[14.5px]"
              >
                {sidebar.openingHours.buttonText}
              </Link>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:w-[70%]">
            {/* Hero Image */}
            <div className="w-full h-[300px] md:h-[450px] relative rounded-[20px] overflow-hidden mb-10">
              <Image
                src={detail.heroImage}
                alt={industry.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Title & Description */}
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px bg-[#3BA9F4] w-12" />
              <span className="text-[#3BA9F4] text-[13px] font-bold tracking-widest uppercase">
                {detail.badge}
              </span>
            </div>
            
            <h2 className="text-[2rem] md:text-[2.8rem] font-bold text-[#000b1e] mb-6 leading-tight">
              {detail.headingMain}
              <span className="text-[#3BA9F4]">{detail.headingHighlight}</span>
            </h2>

            <p className="text-[#5a7184] text-[16px] leading-relaxed mb-12">
              {detail.description}
            </p>

            {/* What We Do */}
            <div className="bg-[#f8f9fa] p-8 md:p-10 rounded-[24px] mb-12">
              <h3 className="text-[1.8rem] md:text-[2.2rem] font-bold text-[#000b1e] mb-2 leading-tight">
                {detail.whatWeDo.titleMain}
                <span className="text-[#3BA9F4]">{detail.whatWeDo.titleHighlight}</span>
              </h3>
              <p className="text-[#5a7184] text-[15px] mb-8">
                {detail.whatWeDo.subtitle}
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {detail.whatWeDo.cards.map((card: any, i: number) => (
                  <div key={i} className="bg-white rounded-[20px] overflow-hidden shadow-sm">
                    <div className="w-full h-[200px] relative">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="p-6">
                      <h4 className="text-[18px] font-bold text-[#000b1e] mb-3">
                        {card.title}
                      </h4>
                      <p className="text-[#5a7184] text-[14px] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* The Challenge */}
            <div>
              <h3 className="text-[1.8rem] md:text-[2.2rem] font-bold text-[#000b1e] mb-3 leading-tight">
                {detail.challenges.titleMain}
                <span className="text-[#3BA9F4]">{detail.challenges.titleHighlight}</span>
              </h3>
              <p className="text-[#5a7184] text-[15px] mb-8 leading-relaxed">
                {detail.challenges.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {detail.challenges.list.map((item: string, i: number) => (
                  <div key={i} className="bg-[#f8f9fa] border border-gray-100 p-5 rounded-[12px] flex items-center">
                    <p className="text-[#5a7184] text-[14.5px] font-medium leading-snug">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
