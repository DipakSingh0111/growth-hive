"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { site, type TestimonialsData, type SectionProps } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function TestimonialsSection({
  data,
  className,
}: SectionProps<TestimonialsData> = {}) {
  const testimonials = data ?? site.testimonials;

  if (!testimonials) return null;

  return (
    <section
      className={`py-8 sm:py-10 md:py-12 bg-[#f7f9fc] md: overflow-hidden ${className ??""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="h-px w-8 md:w-12 bg-[#0066ff]" />
            <span className="text-[#0066ff] font-bold text-xs tracking-[0.15em] uppercase">
              {testimonials.badge}
            </span>
            <span className="h-px w-8 md:w-12 bg-[#0066ff]" />
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#001f3f] mb-2">
            {testimonials.heading.main}
            <span className="text-[#0066ff]">
              {testimonials.heading.highlight}
            </span>
          </h2>

          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto">
            {testimonials.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.list.slice(0, 2).map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-[14px] border border-[#f0f4f8] shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-5 lg:gap-8 items-center sm:items-start md:items-center lg:items-start text-center sm:text-left md:text-center lg:text-left relative overflow-hidden"
            >
              {/* Blue left bar */}
              <div className="absolute left-0 top-10 w-[4px] h-24 bg-[#0066ff]" />
              
              {/* Profile Image */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 shrink-0 rounded-full overflow-hidden mt-1">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col min-w-0">
                <p className="text-[#4a5a70] text-[15px] md:text-base leading-relaxed mb-4">
                  {testimonial.quote}
                </p>

                <h4 className="text-[#001f3f] font-bold text-lg leading-tight">
                  {testimonial.name}
                </h4>
                <span className="text-[#4a5a70] text-sm md:text-[15px] mt-1">
                  {testimonial.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
