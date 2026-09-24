"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function TestimonialsSection() {
  const typedData = data as GrowthHiveData;
  const testimonials = typedData.testimonials;

  if (!testimonials) return null;

  return (
    <section className="bg-[#f7f9fc] py-10 md:py-12 overflow-hidden">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8">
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

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-5xl mx-auto">
          {testimonials.list.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-xl shadow-[0_4px_18px_rgba(0,0,0,0.04)] p-5 md:p-6 flex gap-4 items-start"
            >
              <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-full overflow-hidden">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col border-l-[3px] border-[#0066ff] pl-4 min-w-0">
                <p className="text-gray-600 text-sm leading-relaxed mb-2.5">
                  {testimonial.quote}
                </p>

                <div className="flex items-center gap-0.5 mb-1.5 text-[#ffb800]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} size={13} />
                  ))}
                </div>

                <h4 className="text-[#0066ff] font-bold text-base leading-tight">
                  {testimonial.name}
                </h4>
                <span className="text-gray-500 text-xs mt-0.5">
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
