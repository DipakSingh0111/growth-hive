import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/dataMapper";
import { GrowthHiveData } from "@/types/growthHive";

export async function generateStaticParams() {
  const typedData = data as GrowthHiveData;
  return typedData.caseStudies.list.map((study) => ({
    slug: study.slug,
  }));
}

export default async function CaseStudyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const typedData = data as GrowthHiveData;
  const slug = resolvedParams.slug;

  const caseStudy = typedData.caseStudies.caseStudyDetails?.find(
    (c) => c.slug === slug
  );

  if (!caseStudy) {
    return notFound();
  }

  const cardClass =
    "flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12 items-stretch lg:items-center bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]";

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
          { label: caseStudy.title },
        ]}
      />

      <section className="py-8 sm:py-12 md:py-16 bg-[#fafcff]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 flex flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-14">
          {/* Hero */}
          <div className={cardClass}>
            <div className="flex-1 w-full flex flex-col gap-4 sm:gap-6 order-2 lg:order-1">
              <div>
                <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                  <span className="text-[#0066ff] font-bold text-xs sm:text-sm tracking-widest uppercase">
                    CASE STUDY
                  </span>
                  <span className="w-8 sm:w-12 h-[2px] bg-[#0066ff]" />
                </div>
                <h1 className="text-[1.65rem] sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001533] leading-tight">
                  {caseStudy.title}{" "}
                  <span className="text-[#0066ff]">{caseStudy.highlight}</span>
                </h1>
              </div>

              <p className="text-[#596a85] text-sm sm:text-base md:text-lg leading-relaxed">
                {caseStudy.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-wrap gap-4 sm:gap-y-6 sm:gap-x-6 md:gap-x-10 mt-1 sm:mt-2">
                <div className="flex flex-col gap-0.5 sm:gap-1 border-l-[3px] border-[#cce0ff] pl-3 sm:pl-4">
                  <span className="text-[#001533] font-extrabold text-sm sm:text-[15px]">
                    Client
                  </span>
                  <span className="text-[#3b527a] text-sm sm:text-[15px]">
                    {caseStudy.client}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 sm:gap-1 border-l-[3px] border-[#cce0ff] pl-3 sm:pl-4">
                  <span className="text-[#001533] font-extrabold text-sm sm:text-[15px]">
                    Industry
                  </span>
                  <span className="text-[#3b527a] text-sm sm:text-[15px]">
                    {caseStudy.industry}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 sm:gap-1 border-l-[3px] border-[#cce0ff] pl-3 sm:pl-4">
                  <span className="text-[#001533] font-extrabold text-sm sm:text-[15px]">
                    Duration
                  </span>
                  <span className="text-[#3b527a] text-sm sm:text-[15px]">
                    {caseStudy.duration}
                  </span>
                </div>
              </div>

              <Link
                href="#"
                className="mt-2 sm:mt-4 inline-flex justify-center w-full sm:w-max bg-[#0066ff] hover:bg-[#0044cc] text-white px-8 sm:px-10 py-3 rounded-md font-bold text-sm sm:text-[15px] transition-colors"
              >
                Live Link
              </Link>
            </div>

            <div className="flex-1 w-full aspect-[16/10] sm:aspect-auto sm:h-[320px] md:h-[400px] lg:h-[450px] relative rounded-xl sm:rounded-2xl overflow-hidden shadow-md sm:shadow-lg border border-gray-100 order-1 lg:order-2">
              <Image
                src={caseStudy.mainImage}
                alt={caseStudy.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* 01 Overview */}
          <div className={cardClass}>
            <div className="flex-1 w-full aspect-[16/10] sm:h-[280px] md:h-[350px] sm:aspect-auto relative rounded-xl sm:rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={caseStudy.overview.image}
                alt="Overview"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex-1 w-full flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 mb-1 sm:mb-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0066ff]">
                  01
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001533]">
                  Overview
                </h2>
              </div>
              <p className="text-[#596a85] text-sm sm:text-base leading-relaxed">
                {caseStudy.overview.description}
              </p>
            </div>
          </div>

          {/* 02 The Challenge */}
          <div className={cardClass}>
            <div className="flex-1 w-full flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 mb-1 sm:mb-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0066ff]">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001533]">
                  The Challenge
                </h2>
              </div>
              <p className="text-[#596a85] text-sm sm:text-base leading-relaxed">
                {caseStudy.challenge.description}
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col border border-[#e6f0ff] rounded-xl overflow-hidden">
                {caseStudy.challenge.list.map((item, index) => (
                  <div
                    key={index}
                    className={`px-4 sm:px-6 py-3 sm:py-4 bg-[#f8faff] text-[#596a85] text-sm sm:text-[15px] leading-snug ${
                      index !== caseStudy.challenge.list.length - 1
                        ? "border-b border-[#e6f0ff]"
                        : ""
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 Our Solution */}
          <div className={cardClass}>
            <div className="flex-1 w-full flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 mb-1 sm:mb-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0066ff]">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001533]">
                  Our Solution
                </h2>
              </div>
              <p className="text-[#596a85] text-sm sm:text-base leading-relaxed">
                {caseStudy.solution.description}
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col border border-[#e6f0ff] rounded-xl overflow-hidden">
                {caseStudy.solution.list.map((item, index) => (
                  <div
                    key={index}
                    className={`px-4 sm:px-6 py-3 sm:py-4 bg-[#f8faff] text-[#596a85] text-sm sm:text-[15px] leading-snug ${
                      index !== caseStudy.solution.list.length - 1
                        ? "border-b border-[#e6f0ff]"
                        : ""
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 04 The Results */}
          <div className={cardClass}>
            <div className="flex-1 w-full flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 mb-1 sm:mb-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0066ff]">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001533]">
                  The Results
                </h2>
              </div>
              <p className="text-[#596a85] text-sm sm:text-base leading-relaxed">
                {caseStudy.results.description}
              </p>
            </div>
            <div className="flex-1 lg:flex-[1.5] w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {caseStudy.results.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-[#f8faff] border border-[#e6f0ff] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center justify-center min-h-[110px] sm:min-h-[140px]"
                >
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#0066ff] mb-1.5 sm:mb-2">
                    {stat.value}
                  </span>
                  <span className="text-[#001533] text-xs sm:text-[13px] font-medium leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaway */}
          <div className={`${cardClass} flex-col-reverse lg:flex-row`}>
            <div className="flex-1 w-full flex flex-col gap-3 sm:gap-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001533] mb-1 sm:mb-2">
                Key <span className="text-[#0066ff]">Takeaway</span>
              </h2>
              <p className="text-[#596a85] text-sm sm:text-base leading-relaxed">
                {caseStudy.takeaway.description}
              </p>
            </div>
            <div className="flex-1 w-full aspect-[16/10] sm:h-[250px] md:h-[300px] sm:aspect-auto relative rounded-xl sm:rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={caseStudy.takeaway.image}
                alt="Key Takeaway"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
