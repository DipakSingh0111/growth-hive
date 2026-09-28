"use client";

import React, { useState, useRef, useEffect } from "react";
import PageBanner from "@/components/common/PageBanner";
import { site } from "@/data";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

export default function TestimonialsPage() {
  const testimonials = site.testimonials;
  
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4; // Showing 4 items per page for the grid
  
  const gridRef = useRef<HTMLDivElement>(null);
  const isInitialRender = useRef(true);

  // Always land at top when opening this page
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Scroll to grid top when pagination changes
  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  if (!testimonials) return null;

  const totalPages = Math.ceil(testimonials.list.length / itemsPerPage);
  
  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const startIndex = currentPage * itemsPerPage;
  const visibleTestimonials = testimonials.list.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <PageBanner
        title="Testimonials"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Testimonials" },
        ]}
      />

      <section className="py-16 md:py-24 bg-[#f8f9fc]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 text-center">
          
          {/* Header */}
          <div className="mb-14">
            <span className="text-[#0066ff] text-sm font-bold tracking-wider uppercase mb-3 block">
              {testimonials.badge}
            </span>
            <h2 className="text-3xl md:text-[45px] font-extrabold text-[#001730] mb-5 tracking-tight">
              {testimonials.heading.main}{" "}
              <span className="text-[#0066ff]">{testimonials.heading.highlight}</span>
            </h2>
            <p className="text-[#5a6b82] text-[16px] md:text-[18px]">
              {testimonials.description}
            </p>
          </div>

          {/* Grid */}
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left min-h-[300px]">
            {visibleTestimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="group bg-white rounded-[10px] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-5 lg:gap-6 border-l-[6px] border-[#0066ff] hover:bg-[#001730] transition-colors duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl"
              >
                {/* Avatar */}
                <div className="w-[100px] h-[100px] rounded-full overflow-hidden flex-shrink-0 border-4 border-white shadow-sm">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={100}
                    height={100}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Content */}
                <div>
                  <p className="text-[#5a6b82] group-hover:text-gray-200 text-[15px] leading-[1.8] mb-5 font-medium transition-colors duration-300">
                    {testimonial.quote}
                  </p>

                  <div className="flex items-center justify-center lg:justify-start gap-1 mb-3">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <FaStar key={i} className="text-[#fbbf24] text-lg" />
                    ))}
                  </div>
                  
                  {/* Name & Role */}
                  <h4 className="text-[#001730] group-hover:text-white font-extrabold text-[19px] mb-1 transition-colors duration-300">
                    {testimonial.name}
                  </h4>
                  <p className="text-[#5a6b82] group-hover:text-gray-400 text-[14px] transition-colors duration-300">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-4">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-[#001730] hover:bg-[#0066ff] text-white flex items-center justify-center transition-colors"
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
                className="w-10 h-10 rounded-full bg-[#001730] hover:bg-[#0066ff] text-white flex items-center justify-center transition-colors"
                aria-label="Next"
              >
                <FaChevronRight className="text-sm" />
              </button>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
