"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/common/PageBanner";
import { site } from "@/data";
import {
  BarChart2,
  Users,
  ShieldCheck,
  Headphones,
  Share2,
  Check,
} from "lucide-react";

export default function PricingPage() {
  const { pricing } = site;

  if (!pricing) return null;

  const renderFeatureIcon = (iconName: string) => {
    if (iconName.startsWith("/")) {
      return (
        <Image
          src={iconName}
          alt=""
          width={32}
          height={32}
          className="size-7 sm:size-8 object-contain"
        />
      );
    }
    const props = { size: 28, className: "text-[#0066ff] sm:w-8 sm:h-8" };
    switch (iconName) {
      case "BarChart2":
        return <BarChart2 {...props} />;
      case "Users":
        return <Users {...props} />;
      case "ShieldCheck":
        return <ShieldCheck {...props} />;
      case "Headphones":
        return <Headphones {...props} />;
      default:
        return <BarChart2 {...props} />;
    }
  };

  return (
    <>
      <PageBanner
        title={
          <>
            Pric<span className="text-[#0099ff]">ing</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Pricing" },
        ]}
      />

      <section className="py-8 sm:py-10 md:py-12 sm: md: sm: md: sm: md: bg-white overflow-hidden">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-6 sm:mb-8 md:mb-10">
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-2.5 sm:mb-4">
              <div className="h-px w-6 sm:w-10 md:w-16 bg-gradient-to-r from-transparent to-[#0099ff]" />
              <span className="text-[#0099ff] font-bold text-[11px] sm:text-sm tracking-[0.12em] sm:tracking-[0.15em] uppercase whitespace-nowrap">
                {pricing.badge}
              </span>
              <div className="h-px w-6 sm:w-10 md:w-16 bg-gradient-to-l from-transparent to-[#0099ff]" />
            </div>

            <h2 className="text-[1.5rem] sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001730] leading-[1.25] tracking-tight mb-2.5 sm:mb-4 max-w-[18rem] sm:max-w-none mx-auto">
              <span className="block sm:inline">{pricing.heading.main.trimEnd()}</span>
              {" "}
              <span className="text-[#0066ff]">{pricing.heading.highlight}</span>
            </h2>

            <p className="text-[#5a6b82] text-[13px] sm:text-base md:text-lg max-w-[20rem] sm:max-w-xl md:max-w-2xl leading-relaxed font-medium px-1">
              {pricing.description.replace(/\n/g, " ")}
            </p>
          </div>

          {/* Features — equal 2×2, centered cells */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-2 sm:gap-4 mb-10 sm:mb-14 md:mb-16 max-w-sm sm:max-w-lg md:max-w-4xl mx-auto">
            {pricing.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center sm:text-left"
              >
                <div className="size-14 sm:size-16 rounded-full bg-[#e5f0ff] flex items-center justify-center shrink-0">
                  {renderFeatureIcon(feature.icon)}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[#001730] font-bold text-sm sm:text-base leading-tight">
                    {feature.title}
                  </span>
                  <span className="text-[#5a6b82] text-xs sm:text-sm font-medium">
                    {feature.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8 items-stretch justify-center pt-4 sm:pt-6">
            {pricing.plans.map((plan, index) => {
              const isPopular = plan.isPopular;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col w-full max-w-[340px] sm:max-w-none mx-auto rounded-[40px] sm:rounded-[60px] bg-white transition-all duration-300 h-full ${
                    isPopular
                      ? "z-10 shadow-[0_20px_50px_rgba(0,102,255,0.15)] ring-4 ring-[#0066ff]/20 sm:-translate-y-2"
                      : "shadow-xl border border-gray-100 hover:-translate-y-2"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3.5 sm:-top-4 left-1/2 -translate-x-1/2 bg-[#0066ff] text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider px-3 sm:px-4 py-1 sm:py-1.5 rounded-full z-20 shadow-md whitespace-nowrap">
                      Most Popular
                    </div>
                  )}

                  {/* Top Image */}
                  <div className="relative w-full">
                    <div className="w-full h-[260px] sm:h-[250px] md:h-[260px] overflow-hidden rounded-t-[40px] sm:rounded-t-[60px]">
                      <Image
                        src={plan.image}
                        alt={plan.title}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover object-[center_15%] rounded-t-[40px] sm:rounded-t-[60px]"
                      />
                    </div>

                    {/* Share icon — outside overflow so it stays fully visible */}
                    <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 size-12 sm:size-14 md:size-16 bg-[#0066ff] text-white rounded-full flex items-center justify-center border-4 border-white z-30 shadow-md pointer-events-none">
                      <Share2
                        size={20}
                        strokeWidth={2.5}
                        className="sm:w-6 sm:h-6"
                      />
                    </div>
                  </div>

                  {/* Bottom Content — light curve only, minimal overlap */}
                  <div className="bg-[#001730] flex-1 rounded-t-[36px] sm:rounded-t-[50px] rounded-b-[40px] sm:rounded-b-[60px] -mt-3 sm:-mt-4 pt-10 sm:pt-12 pb-8 sm:pb-10 px-5 sm:px-6 text-center text-white flex flex-col items-center relative z-10">
                    <h3 className="text-lg sm:text-xl font-bold mb-2">
                      {plan.title}
                    </h3>
                    <p className="text-white/60 text-xs leading-relaxed max-w-[200px] mx-auto mb-4 sm:mb-5 min-h-[36px]">
                      {plan.description}
                    </p>

                    <div className="mb-5 sm:mb-6 flex items-baseline justify-center gap-1 flex-wrap">
                      <span className="text-xl sm:text-2xl font-extrabold text-[#00e5ff]">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-white/60 text-xs">
                          {plan.period}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2.5 sm:gap-3 w-full text-left mb-6 sm:mb-8 px-1 sm:px-2 flex-1">
                      {plan.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div className="size-4 rounded-full bg-[#0099ff] flex items-center justify-center shrink-0 mt-0.5">
                            <Check
                              size={10}
                              strokeWidth={4}
                              className="text-white"
                            />
                          </div>
                          <span className="text-white/80 text-[12px] sm:text-[13px] leading-snug font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={plan.button.href}
                      className="w-[90%] sm:w-[85%] py-3 sm:py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 mt-auto bg-transparent border border-white/20 hover:bg-[#00e5ff] hover:text-[#001730] hover:border-[#00e5ff] text-white"
                    >
                      {plan.button.label} <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
