import React from "react";
import Image from "next/image";
import Link from "next/link";
import data from "@/data/dataMapper";
import { notFound } from "next/navigation";
import PageBanner from "@/components/common/PageBanner";

export async function generateStaticParams() {
  return data.industriesPage.content.industries.map(
    (ind: { slug: string }) => ({
      slug: ind.slug,
    })
  );
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = data.industriesPage.content.industries.find(
    (i: { slug: string }) => i.slug === slug
  );

  if (!industry) {
    notFound();
  }

  const { detail } = industry;
  const { sidebar } = data.industriesPage;
  const dh = data.industriesPage.detailHero;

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
          { label: dh.breadcrumbIndustries, href: "/industries" },
          { label: industry.title },
        ]}
      />

      {/* Main Content */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10">
          {/* Sidebar — after content on mobile */}
          <aside className="lg:w-[30%] space-y-5 sm:space-y-8 lg:space-y-10 order-2 lg:order-1 lg:sticky lg:top-28 h-fit">
            <div className="bg-[#f8f9fa] rounded-xl sm:rounded-[20px] p-4 sm:p-6">
              <h3 className="text-base sm:text-[18px] font-bold text-[#000b1e] mb-3 sm:mb-4 pb-3 sm:pb-4 border-b border-gray-200">
                {sidebar.title}
              </h3>
              <ul className="space-y-1">
                {data.industriesPage.content.industries.map(
                  (ind: { slug: string; title: string }, i: number) => {
                    const isActive = ind.slug === slug;
                    return (
                      <li key={i}>
                        <Link
                          href={`/industries/${ind.slug}`}
                          className={`block px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-medium transition-all duration-200 text-sm ${
                            isActive
                              ? "bg-[#0066ff] text-white shadow-md shadow-blue-500/20"
                              : "text-[#5a7184] hover:bg-[#e6f0ff] hover:text-[#0066ff]"
                          }`}
                        >
                          {ind.title}
                        </Link>
                      </li>
                    );
                  }
                )}
              </ul>
            </div>

            <div className="bg-[#f8f9fa] rounded-xl sm:rounded-[20px] p-4 sm:p-6">
              <h3 className="text-base sm:text-[18px] font-bold text-[#000b1e] mb-3 sm:mb-4 pb-3 sm:pb-4 border-b border-gray-200">
                {sidebar.openingHours.title}
              </h3>
              <div className="space-y-3 sm:space-y-4 mb-5 sm:mb-6">
                {sidebar.openingHours.schedule.map(
                  (item: { days: string; hours: string }, i: number) => (
                    <div key={i}>
                      <h5 className="text-[#000b1e] font-bold text-sm">
                        {item.days}
                      </h5>
                      <p className="text-[#5a7184] text-[13px]">{item.hours}</p>
                    </div>
                  )
                )}
              </div>
              <Link
                href={sidebar.openingHours.buttonLink}
                className="block w-full text-center bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium py-3 rounded-lg transition-colors text-sm"
              >
                {sidebar.openingHours.buttonText}
              </Link>
            </div>
          </aside>

          {/* Main content — first on mobile */}
          <div className="lg:w-[70%] min-w-0 order-1 lg:order-2">
            <div className="w-full aspect-[16/10] sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[450px] relative rounded-xl sm:rounded-[20px] overflow-hidden mb-6 sm:mb-8 md:mb-10">
              <Image
                src={detail.heroImage}
                alt={industry.title}
                fill
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover"
                unoptimized
                priority
              />
            </div>

            <div className="flex items-center gap-2.5 sm:gap-4 mb-3 sm:mb-4">
              <div className="h-px bg-[#3BA9F4] w-8 sm:w-12 shrink-0" />
              <span className="text-[#3BA9F4] text-xs sm:text-[13px] font-bold tracking-widest uppercase">
                {detail.badge}
              </span>
            </div>

            <h2 className="text-[1.65rem] sm:text-3xl md:text-[2.8rem] font-bold text-[#000b1e] mb-4 sm:mb-6 leading-tight">
              {detail.headingMain}
              <span className="text-[#3BA9F4]">{detail.headingHighlight}</span>
            </h2>

            <p className="text-[#5a7184] text-sm sm:text-base leading-relaxed mb-8 sm:mb-10 md:mb-12">
              {detail.description}
            </p>

            {/* What We Do */}
            <div className="bg-[#f8f9fa] p-4 sm:p-6 md:p-10 rounded-xl sm:rounded-[24px] mb-8 sm:mb-10 md:mb-12">
              <h3 className="text-xl sm:text-2xl md:text-[2.2rem] font-bold text-[#000b1e] mb-2 leading-tight">
                {detail.whatWeDo.titleMain}
                <span className="text-[#3BA9F4]">
                  {detail.whatWeDo.titleHighlight}
                </span>
              </h3>
              <p className="text-[#5a7184] text-sm sm:text-[15px] mb-5 sm:mb-8 leading-relaxed">
                {detail.whatWeDo.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {detail.whatWeDo.cards.map(
                  (
                    card: {
                      image: string;
                      title: string;
                      description: string;
                    },
                    i: number
                  ) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl sm:rounded-[20px] overflow-hidden shadow-sm"
                    >
                      <div className="w-full h-40 sm:h-[180px] md:h-[200px] relative">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="p-4 sm:p-5 md:p-6">
                        <h4 className="text-base sm:text-lg font-bold text-[#000b1e] mb-2 sm:mb-3 leading-snug">
                          {card.title}
                        </h4>
                        <p className="text-[#5a7184] text-sm leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* The Challenge */}
            <div>
              <h3 className="text-xl sm:text-2xl md:text-[2.2rem] font-bold text-[#000b1e] mb-2 sm:mb-3 leading-tight">
                {detail.challenges.titleMain}
                <span className="text-[#3BA9F4]">
                  {detail.challenges.titleHighlight}
                </span>
              </h3>
              <p className="text-[#5a7184] text-sm sm:text-[15px] mb-5 sm:mb-8 leading-relaxed">
                {detail.challenges.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {detail.challenges.list.map((item: string, i: number) => (
                  <div
                    key={i}
                    className="bg-[#f8f9fa] border border-gray-100 p-4 sm:p-5 rounded-xl flex items-center"
                  >
                    <p className="text-[#5a7184] text-sm font-medium leading-snug">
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
