import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import data from "@/data/dataMapper";
import { notFound } from "next/navigation";
import PageBanner from "@/components/common/PageBanner";

export async function generateStaticParams() {
  return data.teamPage.content.members.map((member: { slug: string }) => ({
    slug: member.slug,
  }));
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = data.teamPage.content.members.find(
    (m: { slug: string }) => m.slug === slug
  );

  if (!member) {
    notFound();
  }

  const { details } = member;
  const contactCount = details.contact.length;
  const dh = data.teamPage.detailHero;

  return (
    <main className="min-h-screen bg-white">
      <PageBanner
        title={
          <>
            {dh.titleMain}
            <span className="text-[#0099ff]">{dh.titleHighlight}</span>
          </>
        }
        breadcrumbs={[
          { label: dh.breadcrumbHome, href: "/" },
          { label: dh.breadcrumbTeam, href: "/team" },
          { label: member.name },
        ]}
      />

      {/* Main Content */}
      <section className="pt-8 sm:pt-12 pb-12 sm:pb-16 max-w-[75rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-16 mb-6 sm:mb-8">
          {/* Left Info */}
          <div className="lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
            <h2 className="text-[1.75rem] sm:text-4xl md:text-[3.5rem] lg:text-[4rem] font-black text-[#000b1e] leading-[1.1] mb-1 sm:mb-2">
              {member.firstName}{" "}
              <span className="text-[#3BA9F4]">{member.lastName}</span>
            </h2>

            <div className="flex items-center gap-2 text-base sm:text-xl md:text-[1.25rem] text-[#000b1e] font-medium mb-5 sm:mb-8">
              <span className="text-[#3BA9F4] text-lg sm:text-[1.5rem]">/</span>{" "}
              {member.role}
            </div>

            <div className="h-px bg-gray-200 w-full mb-5 sm:mb-8 relative">
              <div className="absolute left-0 top-0 h-full w-12 sm:w-16 bg-[#3BA9F4]" />
            </div>

            <p className="text-[#5a7184] text-sm sm:text-[15.5px] leading-relaxed mb-6 sm:mb-10">
              {details.bio}
            </p>

            {/* Contact — 1 col mobile, 2 col sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8">
              {details.contact.map(
                (
                  item: { icon: string; label: string; value: string },
                  i: number
                ) => {
                  const IconComp = (Icons as any)[item.icon] || Icons.Info;
                  const isLastMobile = i === contactCount - 1;
                  const isLastDesktopRow = i >= contactCount - 2;

                  return (
                    <div
                      key={i}
                      className={`flex items-center gap-3.5 sm:gap-5 py-4 sm:py-5 border-b border-gray-200 ${
                        isLastMobile ? "border-b-0 sm:border-b" : ""
                      } ${isLastDesktopRow ? "sm:border-b-0" : ""}`}
                    >
                      <div className="size-11 sm:size-14 rounded-full bg-[#e1f0ff] flex shrink-0 items-center justify-center">
                        <IconComp
                          size={20}
                          strokeWidth={2}
                          className="text-[#000b1e] sm:w-6 sm:h-6"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm sm:text-[15px] font-bold text-[#000b1e] mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-[13px] sm:text-[14px] text-[#5a7184] break-words">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {/* Right Image — show first on mobile */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="relative rounded-2xl sm:rounded-[24px] overflow-hidden bg-[#001f3f] aspect-[4/5] sm:aspect-[4/5] md:aspect-auto md:h-[520px] lg:h-[600px] w-full max-w-[420px] sm:max-w-[500px] mx-auto shadow-xl sm:shadow-2xl">
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 1024px) 90vw, 500px"
                className="object-cover opacity-90 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                unoptimized
              />
              <div className="absolute top-0 right-0 h-full w-9 sm:w-[50px] bg-[#3BA9F4] rounded-l-xl sm:rounded-l-[16px] flex items-center justify-center pointer-events-none">
                <span className="text-white text-[11px] sm:text-[13px] font-bold tracking-[0.15em] sm:tracking-[0.2em] whitespace-nowrap -rotate-90">
                  {details.experienceBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: About + Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 pt-6 sm:pt-8 mt-4 sm:mt-6 border-t border-gray-100">
          {/* About Me */}
          <div className="md:pr-8 lg:pr-12 xl:pr-16 md:border-r md:border-gray-200 pb-8 md:pb-0 border-b md:border-b-0 border-gray-100">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[2rem] font-bold text-[#000b1e] mb-3 sm:mb-4">
              {data.teamPage.detailHero.aboutMain}
              <span className="text-[#3BA9F4]">
                {data.teamPage.detailHero.aboutHighlight}
              </span>
            </h3>
            <p className="text-[#5a7184] text-sm sm:text-[15px] leading-relaxed">
              {details.aboutMe}
            </p>
          </div>

          {/* Key Skills */}
          <div className="md:pl-8 lg:pl-12 xl:pl-16">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[2rem] font-bold text-[#000b1e] mb-5 sm:mb-6 md:mb-8">
              {data.teamPage.detailHero.skillsMain}
              <span className="text-[#3BA9F4]">
                {data.teamPage.detailHero.skillsHighlight}
              </span>
            </h3>

            <div className="space-y-5 sm:space-y-6">
              {details.skills.map(
                (skill: { name: string; percentage: number }, i: number) => (
                  <div key={i} className="w-full">
                    <div className="flex justify-between items-center mb-2.5 gap-3">
                      <span className="text-[13px] sm:text-[14px] font-bold text-[#000b1e] leading-snug">
                        {skill.name}
                      </span>
                      <span className="text-[13px] sm:text-[14px] font-bold text-[#000b1e] shrink-0 tabular-nums">
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-[#e8f3ff] h-1.5 sm:h-[6px] rounded-full relative overflow-visible pr-1.5">
                      <div
                        className="relative h-full bg-[#3BA9F4] rounded-full max-w-full"
                        style={{ width: `${skill.percentage}%` }}
                      >
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 size-2.5 sm:size-3 bg-[#3BA9F4] rounded-full border-2 border-white shadow-sm block" />
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
