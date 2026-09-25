import React from "react";
import Blog from "@/components/Blog";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Blog Hero Section */}
      <section className="bg-[#002b55] text-white pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center text-center">
        {/* Subtle background glow/gradient if needed */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#001a33]/50 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Top Divider */}
          <div className="w-12 h-1 bg-[#3BA9F4] mb-6 rounded-full" />

          {/* Title */}
          <h1 className="text-5xl md:text-[4.5rem] font-black tracking-tight mb-8">
            Blo<span className="text-[#3BA9F4]">g</span>
          </h1>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[15px] font-medium">
            <Link href="/" className="hover:text-[#3BA9F4] transition-colors">
              Home
            </Link>
            <ChevronRight size={16} strokeWidth={3} className="text-white" />
            <span className="text-[#3BA9F4]">Blog</span>
          </div>
        </div>
      </section>

      {/* Main Blog Grid Component */}
      <Blog />
    </main>
  );
}
