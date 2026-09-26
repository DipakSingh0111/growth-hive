"use client";

import React, { useState, useRef, useEffect } from "react";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/dataMapper";
import { GrowthHiveData } from "@/types/growthHive";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ClientsPage() {
  const typedData = data as GrowthHiveData;
  const clients = typedData.clients;

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;

  const gridRef = useRef<HTMLDivElement>(null);
  const isInitialRender = useRef(true);

  // Always land at top when opening this page
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    if (gridRef.current) {
      const topPos =
        gridRef.current.getBoundingClientRect().top + window.scrollY - 180;
      window.scrollTo({ top: topPos, behavior: "smooth" });
    }
  }, [currentPage]);

  if (!clients) return null;

  const totalPages = Math.ceil(clients.list.length / itemsPerPage) || 4;

  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const startIndex = currentPage * itemsPerPage;
  let visibleLogos = clients.list.slice(startIndex, startIndex + itemsPerPage);
  if (visibleLogos.length > 0 && visibleLogos.length < 10) {
    const needed = 10 - visibleLogos.length;
    for (let i = 0; i < needed; i++) {
      if (clients.list[i]) {
        visibleLogos.push(clients.list[i]);
      }
    }
  }

  return (
    <>
      <PageBanner
        title={
          <>
            <span className="text-white">Cli</span>
            <span className="text-[#0099ff]">ents</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Clients" },
        ]}
      />

      <section className="py-10 sm:py-14 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center mb-10 sm:mb-14 md:mb-20">
            {/* Left Image */}
            <div className="lg:col-span-5 rounded-xl sm:rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-full aspect-[16/10] sm:aspect-[16/10] lg:aspect-[4/3] relative max-h-[280px] sm:max-h-none mx-auto">
              <Image
                src={clients.image}
                alt="GrowthHive Clients"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 flex flex-col justify-center lg:pl-4">
              <div className="flex items-center gap-2.5 sm:gap-4 mb-3 sm:mb-4">
                <span className="w-8 sm:w-10 h-px bg-[#0066ff]" />
                <span className="text-[#0066ff] text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase whitespace-nowrap">
                  {clients.badge}
                </span>
                <span className="w-8 sm:w-10 h-px bg-[#0066ff]" />
              </div>

              <h2 className="text-[1.65rem] sm:text-[32px] md:text-[40px] xl:text-[46px] font-extrabold text-[#001730] mb-4 sm:mb-6 leading-[1.2] tracking-tight">
                <span className="whitespace-normal md:whitespace-pre-line">
                  {clients.heading.main}
                </span>
                <span className="text-[#0066ff]">{clients.heading.highlight}</span>
              </h2>

              <p className="text-[#5a6b82] text-sm sm:text-base md:text-[17px] leading-relaxed sm:leading-[1.8] mb-4 sm:mb-6">
                {clients.description}
              </p>

              <p className="text-[#5a6b82] text-sm sm:text-base md:text-[17px] leading-relaxed sm:leading-[1.8]">
                {clients.subDescription}
              </p>
            </div>
          </div>

          {/* Grid Section */}
          <div ref={gridRef} className="bg-white">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {visibleLogos.map((logo, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-lg sm:rounded-xl flex items-center justify-center p-3 sm:p-4 h-[72px] sm:h-[90px] md:h-[100px] shadow-sm hover:shadow-md transition-shadow duration-300 group cursor-pointer"
                >
                  <div className="relative w-full max-w-[100px] sm:max-w-[110px] h-8 sm:h-[45px] opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      sizes="110px"
                      className="object-contain mix-blend-darken"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 sm:mt-12 md:mt-16 flex items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handlePrev}
                className="size-9 sm:size-10 rounded-full bg-[#001730] hover:bg-[#0066ff] text-white flex items-center justify-center transition-colors shadow-md"
                aria-label="Previous"
              >
                <FaChevronLeft className="text-sm" />
              </button>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`size-2 sm:size-2.5 rounded-full transition-colors duration-300 ${
                      currentPage === idx ? "bg-[#0066ff]" : "bg-[#e2e8f0]"
                    }`}
                    aria-label={`Go to page ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="size-9 sm:size-10 rounded-full bg-[#001730] hover:bg-[#0066ff] text-white flex items-center justify-center transition-colors shadow-md"
                aria-label="Next"
              >
                <FaChevronRight className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
