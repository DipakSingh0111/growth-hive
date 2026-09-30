"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/common/PageBanner";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <PageBanner
        title={
          <>
            4<span className="text-[#0099ff]">0</span>4
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "404 Page" }
        ]}
      />

      <section className="py-8 sm:py-10 md:py-12 sm: md: sm: md: md: bg-white flex items-center justify-center">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          
          <div className="relative w-full max-w-[500px] h-[250px] md:h-[300px] mb-8">
            <Image 
              src="/images/404-illustration.png" 
              alt="404 Not Found"
              fill
              className="object-contain"
            />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#001730] mb-5 tracking-tight">
            Page Not <span className="text-[#0066ff]">Found!</span>
          </h1>
          
          <p className="text-[#5a6b82] text-lg md:text-xl font-medium max-w-md mb-10 leading-relaxed">
            The page you're looking for doesn't exist or may have been moved.
          </p>

          <Link 
            href="/"
            className="bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold text-[17px] py-4 px-10 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_8px_25px_rgba(0,102,255,0.3)] hover:-translate-y-1"
          >
            Back to Home <ArrowRight size={20} strokeWidth={2.5} />
          </Link>

        </div>
      </section>
    </>
  );
}
