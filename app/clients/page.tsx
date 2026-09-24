"use client";

import React, { useState, useRef, useEffect } from "react";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ClientsPage() {
  const typedData = data as GrowthHiveData;
  const clients = typedData.clients;
  
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10; // Showing 10 items per page for the grid (5x2)
  
  const gridRef = useRef<HTMLDivElement>(null);
  const isInitialRender = useRef(true);

  // Scroll to grid top when page changes
  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }
    
    if (gridRef.current) {
      const topPos = gridRef.current.getBoundingClientRect().top + window.scrollY - 180;
      window.scrollTo({ top: topPos, behavior: 'smooth' });
    }
  }, [currentPage]);

  if (!clients) return null;

  const totalPages = Math.ceil(clients.list.length / itemsPerPage) || 4; // Default to 4 for decorative purpose if less data
  
  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const startIndex = currentPage * itemsPerPage;
  // Duplicate list items if not enough to fill 10
  let visibleLogos = clients.list.slice(startIndex, startIndex + itemsPerPage);
  if (visibleLogos.length > 0 && visibleLogos.length < 10) {
    const needed = 10 - visibleLogos.length;
    for(let i = 0; i < needed; i++) {
        if(clients.list[i]) {
            visibleLogos.push(clients.list[i]);
        }
    }
  }

  return (
    <>
      <PageBanner
        title={
          <>
            <span className="text-white">Cli</span><span className="text-[#0099ff]">ents</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Clients" },
        ]}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
            {/* Left Image */}
            <div className="lg:col-span-5 rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/3] relative">
              <Image 
                src={clients.image} 
                alt="GrowthHive Clients"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Right Content */}
            <div className="lg:col-span-7 flex flex-col justify-center lg:pl-4">
              <div className="flex items-center gap-4 mb-4">
                <span className="w-10 h-[1px] bg-[#0066ff]"></span>
                <span className="text-[#0066ff] text-[13px] font-bold tracking-[0.15em] uppercase">
                  {clients.badge}
                </span>
                <span className="w-10 h-[1px] bg-[#0066ff]"></span>
              </div>
              
              <h2 className="text-[32px] md:text-[40px] xl:text-[46px] font-extrabold text-[#001730] mb-6 leading-[1.15] tracking-tight whitespace-pre-line">
                {clients.heading.main}
                <span className="text-[#0066ff]">{clients.heading.highlight}</span>
              </h2>
              
              <p className="text-[#5a6b82] text-[16px] md:text-[17px] leading-[1.8] mb-6">
                {clients.description}
              </p>
              
              <p className="text-[#5a6b82] text-[16px] md:text-[17px] leading-[1.8]">
                {clients.subDescription}
              </p>
            </div>
          </div>

          {/* Grid Section */}
          <div ref={gridRef} className="bg-white">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {visibleLogos.map((logo, index) => (
                <div 
                  key={index}
                  className="bg-white border border-gray-100 rounded-xl flex items-center justify-center p-4 h-[100px] shadow-sm hover:shadow-md transition-shadow duration-300 group cursor-pointer"
                >
                  <div className="relative w-[110px] h-[45px] opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      className="object-contain mix-blend-darken"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-16 flex items-center justify-center gap-4">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-[#001730] hover:bg-[#0066ff] text-white flex items-center justify-center transition-colors shadow-md"
                aria-label="Previous"
              >
                <FaChevronLeft className="text-sm" />
              </button>
              
              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                      currentPage === idx ? "bg-[#0066ff]" : "bg-[#e2e8f0]"
                    }`}
                    aria-label={`Go to page ${idx + 1}`}
                  ></button>
                ))}
              </div>
              
              <button 
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-[#001730] hover:bg-[#0066ff] text-white flex items-center justify-center transition-colors shadow-md"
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
