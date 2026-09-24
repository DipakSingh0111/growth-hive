import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";

export async function generateStaticParams() {
  const typedData = data as GrowthHiveData;
  return typedData.caseStudies.list.map((study) => ({
    slug: study.slug,
  }));
}

export default async function CaseStudyDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const typedData = data as GrowthHiveData;
  const slug = resolvedParams.slug;
  
  const caseStudy = typedData.caseStudies.caseStudyDetails?.find(c => c.slug === slug);
  
  if (!caseStudy) {
    return notFound();
  }

  return (
    <>
      <PageBanner
        title={
          <>
            Case Study <span className="text-[#0099ff]">Details</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: caseStudy.title }
        ]}
      />

      <section className="py-12 md:py-16 bg-[#fafcff]">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8 flex flex-col gap-10 md:gap-14">
          
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row gap-10 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
            <div className="flex-1 w-full flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[#0066ff] font-bold text-sm tracking-widest uppercase">CASE STUDY</span>
                  <span className="w-12 h-[2px] bg-[#0066ff]" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-[#001533] leading-tight">
                  {caseStudy.title} <span className="text-[#0066ff]">{caseStudy.highlight}</span>
                </h1>
              </div>
              <p className="text-[#596a85] text-base md:text-lg leading-relaxed">
                {caseStudy.description}
              </p>
              
              <div className="flex flex-wrap gap-y-6 gap-x-10 mt-2">
                <div className="flex flex-col gap-1 border-l-[3px] border-[#cce0ff] pl-4">
                  <span className="text-[#001533] font-extrabold text-[15px]">Client</span>
                  <span className="text-[#3b527a] text-[15px]">{caseStudy.client}</span>
                </div>
                <div className="flex flex-col gap-1 border-l-[3px] border-[#cce0ff] pl-4">
                  <span className="text-[#001533] font-extrabold text-[15px]">Industry</span>
                  <span className="text-[#3b527a] text-[15px]">{caseStudy.industry}</span>
                </div>
                <div className="flex flex-col gap-1 border-l-[3px] border-[#cce0ff] pl-4">
                  <span className="text-[#001533] font-extrabold text-[15px]">Duration</span>
                  <span className="text-[#3b527a] text-[15px]">{caseStudy.duration}</span>
                </div>
              </div>

              <Link 
                href="#" 
                className="mt-6 w-max bg-[#0066ff] hover:bg-[#0044cc] text-white px-10 py-3 rounded-md font-bold text-[15px] transition-colors"
              >
                Live Link
              </Link>
            </div>
            
            <div className="flex-1 w-full h-[300px] md:h-[450px] relative rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <Image
                src={caseStudy.mainImage}
                alt={caseStudy.title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* 01 Overview */}
          <div className="flex flex-col lg:flex-row gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
            <div className="flex-1 w-full h-[250px] md:h-[350px] relative rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={caseStudy.overview.image}
                alt="Overview"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 w-full flex flex-col gap-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-5xl font-extrabold text-[#0066ff]">01</span>
                <h2 className="text-3xl font-extrabold text-[#001533]">Overview</h2>
              </div>
              <p className="text-[#596a85] text-base leading-relaxed">
                {caseStudy.overview.description}
              </p>
            </div>
          </div>

          {/* 02 The Challenge */}
          <div className="flex flex-col lg:flex-row gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
            <div className="flex-1 w-full flex flex-col gap-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-5xl font-extrabold text-[#0066ff]">02</span>
                <h2 className="text-3xl font-extrabold text-[#001533]">The Challenge</h2>
              </div>
              <p className="text-[#596a85] text-base leading-relaxed">
                {caseStudy.challenge.description}
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col border border-[#e6f0ff] rounded-xl overflow-hidden">
                {caseStudy.challenge.list.map((item, index) => (
                  <div key={index} className={`px-6 py-4 bg-[#f8faff] text-[#596a85] text-[15px] ${index !== caseStudy.challenge.list.length - 1 ? 'border-b border-[#e6f0ff]' : ''}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 Our Solution */}
          <div className="flex flex-col lg:flex-row gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
            <div className="flex-1 w-full flex flex-col gap-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-5xl font-extrabold text-[#0066ff]">03</span>
                <h2 className="text-3xl font-extrabold text-[#001533]">Our Solution</h2>
              </div>
              <p className="text-[#596a85] text-base leading-relaxed">
                {caseStudy.solution.description}
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col border border-[#e6f0ff] rounded-xl overflow-hidden">
                {caseStudy.solution.list.map((item, index) => (
                  <div key={index} className={`px-6 py-4 bg-[#f8faff] text-[#596a85] text-[15px] ${index !== caseStudy.solution.list.length - 1 ? 'border-b border-[#e6f0ff]' : ''}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 04 The Results */}
          <div className="flex flex-col lg:flex-row gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
            <div className="flex-1 w-full flex flex-col gap-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-5xl font-extrabold text-[#0066ff]">04</span>
                <h2 className="text-3xl font-extrabold text-[#001533]">The Results</h2>
              </div>
              <p className="text-[#596a85] text-base leading-relaxed">
                {caseStudy.results.description}
              </p>
            </div>
            <div className="flex-[1.5] w-full grid grid-cols-2 md:grid-cols-4 gap-4">
              {caseStudy.results.stats.map((stat, index) => (
                <div key={index} className="bg-[#f8faff] border border-[#e6f0ff] rounded-2xl p-5 flex flex-col items-center text-center justify-center min-h-[140px]">
                  <span className="text-3xl font-extrabold text-[#0066ff] mb-2">{stat.value}</span>
                  <span className="text-[#001533] text-[13px] font-medium leading-snug">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaway */}
          <div className="flex flex-col-reverse lg:flex-row gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
            <div className="flex-1 w-full flex flex-col gap-4">
              <h2 className="text-3xl font-extrabold text-[#001533] mb-2">
                Key <span className="text-[#0066ff]">Takeaway</span>
              </h2>
              <p className="text-[#596a85] text-base leading-relaxed">
                {caseStudy.takeaway.description}
              </p>
            </div>
            <div className="flex-1 w-full h-[250px] md:h-[300px] relative rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={caseStudy.takeaway.image}
                alt="Key Takeaway"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
