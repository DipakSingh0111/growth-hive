"use client";

import React, { useEffect } from "react";
import PageBanner from "@/components/common/PageBanner";
import { motion } from "framer-motion";
import type { LegalPagesData } from "@/data";

type LegalPageContent = LegalPagesData[keyof LegalPagesData];

interface LegalPageLayoutProps {
  pageId: string;
  data: LegalPageContent;
  breadcrumbLabel: string;
  className?: string;
}

export default function LegalPageLayout({
  pageId,
  data,
  breadcrumbLabel,
  className,
}: LegalPageLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageId]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as any }
    }
  };

  return (
    <>
      <PageBanner
        title={
          <>
            {data.heading.main}{pageId === 'disclaimer' ? "" : " "}
            {data.heading.highlight && (
              <span className="text-[#0099ff]">
                {data.heading.highlight}
              </span>
            )}
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: breadcrumbLabel },
        ]}
      />

      <section
        className={`py-8 sm:py-10 md:py-12 md: bg-white overflow-hidden ${className ??""}`.trim()}
      >
        <motion.div 
          className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 [&>*]:max-w-[1000px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Main Heading & Intro */}
          <motion.div variants={itemVariants} className="mb-10">
            <h1 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#001730] mb-4 tracking-tight">
              {data.heading.main}{" "}
              {data.heading.highlight && (
                <span className="text-[#0066ff]">
                  {data.heading.highlight}
                </span>
              )}
            </h1>
            <p className="text-[#5a6b82] text-[15px] md:text-[16px] leading-relaxed">
              {data.description}
            </p>
          </motion.div>

          {/* Policy Sections */}
          <div className="flex flex-col">
            {data.policies.map((policy, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="py-8 border-t border-[#003399]/10"
              >
                <h2 className="text-[#001730] text-[22px] font-bold mb-3 tracking-tight">
                  {policy.title}
                </h2>
                <p className="text-[#5a6b82] text-[15px] leading-relaxed font-medium">
                  {policy.content}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
