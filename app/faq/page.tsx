"use client";

import React, { useState } from "react";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQPage() {
  const typedData = data as GrowthHiveData;
  const { faq } = typedData;

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faq) return null;

  return (
    <>
      <PageBanner
        title={
          <>
            FA<span className="text-[#0099ff]">Q</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" }
        ]}
      />

      <section className="pt-8 pb-12 md:pt-10 md:pb-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-10 md:mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-[#0099ff]"></div>
              <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
                {faq.badge}
              </span>
              <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-[#001730] leading-[1.2] tracking-tight mb-6">
              {faq.heading.main} <span className="text-[#0066ff]">{faq.heading.highlight}</span>
            </h2>
            
            <p className="text-[#5a6b82] text-base md:text-lg max-w-2xl leading-relaxed">
              {faq.description}
            </p>
          </div>

          {/* FAQ Grid -> Two Independent Columns for Masonry-like layout */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* Left Column */}
            <div className="flex-1 flex flex-col gap-4 w-full">
              {faq.list.map((item, index) => {
                if (index % 2 !== 0) return null; // Only even indices
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen ? "border-[#003399]" : "border-gray-200"
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-colors duration-300 ${
                        isOpen ? "bg-[#003399] text-white" : "bg-white text-[#001730] hover:bg-gray-50"
                      }`}
                    >
                      <span className="font-bold text-[16px] md:text-[17px] pr-4">
                        {item.question}
                      </span>
                      <div 
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          isOpen ? "bg-white/20 text-white" : "bg-[#e5f0ff] text-[#0066ff]"
                        }`}
                      >
                        {isOpen ? <Minus size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                      </div>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="bg-[#f2f7fd] p-5 md:p-6 border-t border-[#003399]/10">
                            <p className="text-[#4a5a70] text-[15px] leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="flex-1 flex flex-col gap-4 w-full">
              {faq.list.map((item, index) => {
                if (index % 2 === 0) return null; // Only odd indices
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen ? "border-[#003399]" : "border-gray-200"
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-colors duration-300 ${
                        isOpen ? "bg-[#003399] text-white" : "bg-white text-[#001730] hover:bg-gray-50"
                      }`}
                    >
                      <span className="font-bold text-[16px] md:text-[17px] pr-4">
                        {item.question}
                      </span>
                      <div 
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          isOpen ? "bg-white/20 text-white" : "bg-[#e5f0ff] text-[#0066ff]"
                        }`}
                      >
                        {isOpen ? <Minus size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                      </div>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="bg-[#f2f7fd] p-5 md:p-6 border-t border-[#003399]/10">
                            <p className="text-[#4a5a70] text-[15px] leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
