import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Poppins } from "next/font/google";
import PageBanner from "@/components/common/PageBanner";
import { site } from "@/data";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateStaticParams() {
  return site.caseStudies.list.map((study) => ({
    slug: study.slug,
  }));
}

function SectionTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4 sm:gap-5 mb-3 sm:mb-4">
      <span className="text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-[#0066ff] leading-none">
        {number}
      </span>
      <h2 className="text-2xl sm:text-[1.75rem] md:text-[2rem] font-semibold text-[#0b1f5c] leading-none">
        {title}
      </h2>
    </div>
  );
}

function PointList({ items }: { items: string[] }) {
  return (
    <ul className="bg-[#eef4ff] rounded-lg overflow-hidden">
      {items.map((item, index) => (
        <li
          key={index}
          className={`px-5 sm:px-6 py-3 sm:py-3.5 text-[#1f2d5a] text-sm sm:text-[15px] ${
            index !== items.length - 1 ? "border-b border-white" : ""
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const caseStudy = site.caseStudies.caseStudyDetails.find(
    (c) => c.slug === slug
  );

  if (!caseStudy) {
    return notFound();
  }

  const liveLink =
    "liveLink" in caseStudy && typeof caseStudy.liveLink === "string"
      ? caseStudy.liveLink
      : "/contact";

  const meta = [
    { label: "Client", value: caseStudy.client },
    { label: "Industry", value: caseStudy.industry },
    { label: "Duration", value: caseStudy.duration },
  ];

  const lightCard = "bg-[#f3f7ff] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8";
  const whiteCard =
    "bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-[#e3ecfb] shadow-[0_6px_24px_rgba(0,70,200,0.05)]";

  return (
    <div className={poppins.className}>
      <PageBanner
        title={
          <>
            Case Study <span className="text-[#0099ff]">Details</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Study Details" },
        ]}
      />

      <section className={`bg-white py-10 sm:py-12 md:py-16`}>
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 flex flex-col gap-6 sm:gap-8">
          {/* Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-2 sm:mb-4">
            <div className="flex flex-col order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="text-[#0066ff] font-medium text-xs sm:text-sm tracking-[0.12em] uppercase">
                  Case Study
                </span>
                <span className="w-10 sm:w-14 h-px bg-[#0066ff]" />
              </div>

              <h1 className="text-[1.75rem] sm:text-4xl md:text-[2.75rem] lg:text-[3rem] font-bold text-[#0b1f5c] leading-[1.15] mb-4 sm:mb-5">
                {caseStudy.title}{" "}
                {caseStudy.highlight && (
                  <span className="text-[#0066ff]">{caseStudy.highlight}</span>
                )}
              </h1>

              <p className="text-[#3c4a6b] text-sm sm:text-base md:text-[17px] leading-relaxed mb-6 sm:mb-7">
                {caseStudy.description}
              </p>

              <div className="flex flex-wrap items-stretch gap-y-4 mb-7 sm:mb-8">
                {meta.map((item, index) => (
                  <div
                    key={item.label}
                    className={`flex flex-col gap-1 pr-6 sm:pr-10 ${
                      index !== 0 ? "pl-6 sm:pl-10 border-l border-[#c9d8f2]" : ""
                    }`}
                  >
                    <span className="text-[#0b1f5c] font-semibold text-sm sm:text-[15px]">
                      {item.label}
                    </span>
                    <span className="text-[#3c4a6b] text-sm sm:text-[15px]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href={liveLink}
                target={liveLink.startsWith("http") ? "_blank" : undefined}
                rel={liveLink.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center self-start bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium text-sm sm:text-base px-10 sm:px-14 py-3 sm:py-3.5 rounded-md shadow-md hover:shadow-lg transition-all duration-300"
              >
                Live Link
              </Link>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg order-1 lg:order-2">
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
          <div className={`${lightCard} grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 md:gap-8 items-center`}>
            <div className="relative w-full aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden">
              <Image
                src={caseStudy.overview.image}
                alt="Overview"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div>
              <SectionTitle number="01" title="Overview" />
              <p className="text-[#3c4a6b] text-sm sm:text-base leading-relaxed">
                {caseStudy.overview.description}
              </p>
            </div>
          </div>

          {/* 02 The Challenge */}
          <div className={`${whiteCard} grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6 lg:gap-10 items-center`}>
            <div>
              <SectionTitle number="02" title="The Challenge" />
              <p className="text-[#3c4a6b] text-sm sm:text-base leading-relaxed">
                {caseStudy.challenge.description}
              </p>
            </div>
            <PointList items={caseStudy.challenge.list} />
          </div>

          {/* 03 Our Solution */}
          <div className={`${whiteCard} grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6 lg:gap-10 items-center`}>
            <div>
              <SectionTitle number="03" title="Our Solution" />
              <p className="text-[#3c4a6b] text-sm sm:text-base leading-relaxed">
                {caseStudy.solution.description}
              </p>
            </div>
            <PointList items={caseStudy.solution.list} />
          </div>

          {/* 04 The Results */}
          <div className={`${lightCard} grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 lg:gap-10 items-center`}>
            <div>
              <SectionTitle number="04" title="The Results" />
              <p className="text-[#3c4a6b] text-sm sm:text-base leading-relaxed">
                {caseStudy.results.description}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {caseStudy.results.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center text-center min-h-[110px] sm:min-h-[130px] shadow-[0_4px_16px_rgba(0,70,200,0.06)]"
                >
                  <span className="text-2xl sm:text-3xl font-bold text-[#0066ff] mb-1.5">
                    {stat.value}
                  </span>
                  <span className="text-[#1f2d5a] text-xs sm:text-[13px] leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaway */}
          <div className={`${whiteCard} grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6 lg:gap-10 items-center`}>
            <div className="order-2 lg:order-1">
              <h2 className="text-2xl sm:text-[1.75rem] md:text-[2rem] font-semibold text-[#0b1f5c] mb-3 sm:mb-4">
                Key <span className="text-[#0066ff]">Takeaway</span>
              </h2>
              <p className="text-[#3c4a6b] text-sm sm:text-base leading-relaxed">
                {caseStudy.takeaway.description}
              </p>
            </div>
            <div className="relative w-full aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden order-1 lg:order-2">
              <Image
                src={caseStudy.takeaway.image}
                alt="Key Takeaway"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
