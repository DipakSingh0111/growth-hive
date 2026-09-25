"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "../data/growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const getCategoryColor = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("marketing") || cat.includes("e-commerce")) return "bg-[#3BA9F4]";
  if (cat.includes("business") || cat.includes("strategy")) return "bg-[#9b51e0]";
  if (cat.includes("design") || cat.includes("trends")) return "bg-[#ff3366]";
  if (cat.includes("seo") || cat.includes("content")) return "bg-[#00c4b5]";
  if (cat.includes("social")) return "bg-[#ff7a00]";
  return "bg-[#3BA9F4]"; // default
};

const generateSlug = (title: string) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

interface BlogProps {
  limit?: number;
}

function BlogContent({ limit }: BlogProps) {
  const typedData = data as GrowthHiveData;
  const { blog } = typedData;
  
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  let filteredPosts = blog.posts;
  if (categoryParam) {
    filteredPosts = filteredPosts.filter(
      (post) => post.category.toLowerCase() === categoryParam.toLowerCase()
    );
  }

  const postsToShow = limit ? filteredPosts.slice(0, limit) : filteredPosts;

  return (
    <section className="bg-white py-14 md:py-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-[85rem] mx-auto px-4 md:px-8"
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center text-center mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-[#3BA9F4]" />
            <span className="text-[#3BA9F4] font-semibold text-sm tracking-widest uppercase">
              {blog.badge}
            </span>
            <span className="h-px w-10 bg-[#3BA9F4]" />
          </div>
          <h2 className="text-3xl md:text-[2.75rem] text-[#000b1e] font-bold leading-tight mb-4 max-w-3xl whitespace-pre-line">
            {categoryParam ? `Posts for ${categoryParam}` : blog.heading.main}
            {!categoryParam && <span className="text-[#3BA9F4]">{blog.heading.highlight}</span>}
          </h2>
          <p className="text-[#5a7184] text-sm md:text-base max-w-2xl font-medium">
            {blog.description}
          </p>
        </motion.div>

        {postsToShow.length === 0 ? (
          <p className="text-center text-gray-500 font-medium py-10">No posts found in this category.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {postsToShow.map((post, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="bg-white rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100/50 overflow-hidden group flex flex-col h-full hover:shadow-[0_8px_30px_rgb(59,169,244,0.15)] transition-shadow duration-300"
              >
                <div className="w-full h-52 relative overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div
                    className={`absolute top-4 left-4 text-white text-[11px] font-semibold tracking-wide px-4 py-1.5 rounded-full shadow-md z-10 ${getCategoryColor(
                      post.category
                    )}`}
                  >
                    {post.category}
                  </div>
                </div>

                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <span className="text-[#5a7184] text-[11px] font-bold uppercase tracking-wider mb-2 block">
                    {post.date}
                  </span>
                  <h3 className="text-[#000b1e] font-bold text-[19px] leading-snug mb-3 group-hover:text-[#3BA9F4] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[#5a7184] text-[13px] leading-relaxed mb-6 line-clamp-3">
                    {post.description}
                  </p>
                  <Link
                    href={`/blog/${generateSlug(post.title)}`}
                    className="mt-auto inline-flex items-center gap-1.5 text-[#3BA9F4] text-[14px] font-bold hover:text-[#000b1e] transition-colors"
                  >
                    Read More <ArrowRight size={16} strokeWidth={2.5} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}

export default function Blog(props: BlogProps) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-gray-500">Loading blogs...</div>}>
      <BlogContent {...props} />
    </Suspense>
  );
}
