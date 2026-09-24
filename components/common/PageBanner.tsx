"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface PageBannerProps {
  title: React.ReactNode;
  breadcrumbs: { label: string; href?: string }[];
}

export default function PageBanner({ title, breadcrumbs }: PageBannerProps) {
  return (
    <section className="bg-[#001f3f] py-10 md:py-28 relative overflow-hidden border-t border-[#003b70]/40">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="h-1 w-10 bg-[#0099ff] mx-auto mb-3" />
          <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-2.5">
            {title}
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-sm md:text-base">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#0099ff]">{crumb.label}</span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <span className="text-gray-400">&gt;</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
