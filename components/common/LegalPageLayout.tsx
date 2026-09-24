"use client";

import React, { useEffect } from "react";
import PageBanner from "@/components/common/PageBanner";
import Link from "next/link";
import { motion } from "framer-motion";

interface LegalPageLayoutProps {
  pageId: string;
  data: {
    heading: { main: string; highlight?: string };
    description: string;
    policies: { title: string; content: string }[];
  };
  breadcrumbLabel: string;
}

export default function LegalPageLayout({ pageId, data, breadcrumbLabel }: LegalPageLayoutProps) {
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
            {data.heading.main}{" "}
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

      <section className="py-12 md:py-16 bg-white overflow-hidden">
        <motion.div 
          className="max-w-[1000px] mx-auto px-4 md:px-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Top Breadcrumb Text */}
          <motion.div variants={itemVariants} className="text-[#5a6b82] text-sm mb-4 font-medium">
            <Link href="/" className="hover:text-[#0066ff] transition-colors">
              Home
            </Link>
            <span className="mx-2">&gt;</span>
            <span className="text-[#001730]">{breadcrumbLabel}</span>
          </motion.div>

          {/* Main Heading & Intro */}
          <motion.div variants={itemVariants} className="mb-10">
            <h1 className="text-3xl md:text-[40px] font-extrabold text-[#001730] mb-4 tracking-tight">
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
