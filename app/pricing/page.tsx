"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import { BarChart2, Users, ShieldCheck, Headphones, Share2, Check } from "lucide-react";

export default function PricingPage() {
  const typedData = data as GrowthHiveData;
  const { pricing } = typedData;

  if (!pricing) return null;

  const renderFeatureIcon = (iconName: string) => {
    const props = { size: 24, className: "text-[#0066ff]" };
    switch (iconName) {
      case "BarChart2": return <BarChart2 {...props} />;
      case "Users": return <Users {...props} />;
      case "ShieldCheck": return <ShieldCheck {...props} />;
      case "Headphones": return <Headphones {...props} />;
      default: return <BarChart2 {...props} />;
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
          { label: "Pricing" }
        ]}
      />

      <section className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-12">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-[#0099ff]"></div>
              <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
                {pricing.badge}
              </span>
              <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-[#001730] leading-[1.2] tracking-tight mb-4">
              {pricing.heading.main} <span className="text-[#0066ff]">{pricing.heading.highlight}</span>
            </h2>
            
            <p className="text-[#5a6b82] text-base md:text-lg max-w-2xl leading-relaxed whitespace-pre-line font-medium">
              {pricing.description}
            </p>
          </div>

          {/* Features Badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 mb-20 md:mb-24">
            {pricing.features.map((feature, idx) => (
              <React.Fragment key={idx}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#e5f0ff] flex items-center justify-center shrink-0">
                    {renderFeatureIcon(feature.icon)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[#001730] font-bold text-sm leading-tight">{feature.title}</span>
                    <span className="text-[#5a6b82] text-xs font-medium">{feature.subtitle}</span>
                  </div>
                </div>
                {idx < pricing.features.length - 1 && (
                  <div className="hidden md:block w-px h-8 bg-gray-200"></div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8 items-stretch justify-center max-w-[1200px] mx-auto pt-6">
            {pricing.plans.map((plan, index) => {
              const isPopular = plan.isPopular;

              return (
                <div 
                  key={index} 
                  className={`relative flex flex-col w-full max-w-[320px] mx-auto rounded-[60px] bg-white transition-all duration-300 h-full ${
                    isPopular ? "z-10 shadow-[0_20px_50px_rgba(0,102,255,0.15)] ring-4 ring-[#0066ff]/20 -translate-y-2" : "shadow-xl border border-gray-100 hover:-translate-y-2"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#0066ff] text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full z-20 shadow-md">
                      Most Popular
                    </div>
                  )}

                  {/* Top Image Section */}
                  <div className="w-full h-[240px] overflow-hidden rounded-t-[60px] relative">
                    <Image 
                      src={plan.image}
                      alt={plan.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover rounded-t-[60px] object-top"
                    />
                  </div>

                  {/* Share icon at the junction (Image h=240, blue overlaps by 24px (-mt-6), so junction peak is at 216px) */}
                  <div className="absolute top-[216px] -mt-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#0066ff] text-white rounded-full flex items-center justify-center border-4 border-white z-20 shadow-md">
                    <Share2 size={24} strokeWidth={2.5} />
                  </div>

                  {/* Bottom Content Section - curves up over the image */}
                  <div className="bg-[#001730] flex-1 rounded-t-[50px] rounded-b-[60px] -mt-6 pt-10 pb-10 px-6 text-center text-white flex flex-col items-center relative z-10">
                    <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                    <p className="text-white/60 text-xs leading-relaxed max-w-[200px] mx-auto mb-5 min-h-[36px]">
                      {plan.description}
                    </p>
                    
                    <div className="mb-6 flex items-baseline justify-center gap-1">
                      <span className="text-2xl font-extrabold text-[#00e5ff]">{plan.price}</span>
                      {plan.period && <span className="text-white/60 text-xs">{plan.period}</span>}
                    </div>

                    <div className="flex flex-col gap-3 w-full text-left mb-8 px-2 flex-1">
                      {plan.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div className="w-4 h-4 rounded-full bg-[#0099ff] flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={10} strokeWidth={4} className="text-white" />
                          </div>
                          <span className="text-white/80 text-[13px] leading-snug font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link 
                      href={plan.button.href}
                      className="w-[85%] py-3.5 rounded-full font-bold text-[14px] flex items-center justify-center gap-2 transition-all duration-300 mt-auto bg-transparent border border-white/20 hover:bg-[#00e5ff] hover:text-[#001730] hover:border-[#00e5ff] text-white shadow-[0_4px_20px_rgba(0,229,255,0)] hover:shadow-[0_4px_20px_rgba(0,229,255,0.3)]"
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
