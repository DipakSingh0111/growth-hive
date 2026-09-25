import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Calendar,
  User,
  CheckCircle2,
  Search,
  Link as LinkIcon,
} from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import data from "../../../data/growthHive.json";
import ScrollToTop from "./ScrollToTop";

// Helper to generate a URL-friendly slug from a title
const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
};

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = data.blog.posts;

  // Find the requested post by slug, fallback to the first post if not found
  const post = posts.find((p) => generateSlug(p.title) === slug) || posts[0];

  // Get the latest 4 posts for the sidebar
  const latestPosts = posts.slice(0, 4);

  return (
    <main className="min-h-screen bg-white text-[#001730]">
      <ScrollToTop />
      {/* Hero Section */}
      <section className="bg-[#002b55] text-white pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#001a33]/50 pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center px-4">
          <div className="w-12 h-1 bg-[#3BA9F4] mb-6 rounded-full" />
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8">
            Blog <span className="text-[#3BA9F4]">Details</span>
          </h1>
          <div className="flex items-center gap-2 text-[15px] font-medium text-white/80 flex-wrap justify-center">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={16} strokeWidth={2.5} />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight size={16} strokeWidth={2.5} />
            <span className="text-[#3BA9F4] font-semibold">{post.category}</span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-[85rem] mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* LEFT COLUMN - BLOG CONTENT */}
          <div className="lg:w-[70%]">
            {/* Featured Image */}
            <div className="relative w-full h-[350px] md:h-[500px] rounded-[20px] overflow-hidden mb-8">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute top-6 left-6 bg-[#3BA9F4] text-white text-[13px] font-semibold tracking-wide px-5 py-1.5 rounded-full z-10">
                {post.category}
              </div>
            </div>

            {/* Meta Data */}
            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-[#3BA9F4]" />
                <span className="text-[#000b1e] font-semibold text-[14px]">
                  {post.date}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-[#3BA9F4]" />
                <span className="text-[#000b1e] font-semibold text-[14px]">
                  By {post.author?.name || "Priya Sharma"}
                </span>
              </div>
            </div>

            {/* Main Title */}
            <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#000b1e] mb-6 leading-tight">
              {post.title}
            </h2>

            {/* Content */}
            <div className="prose prose-lg max-w-none text-[#5a7184] mb-12">
  <p className="mb-6 leading-relaxed text-[15px]">{post.content?.intro}</p>
  <h3 className="text-[22px] font-bold text-[#3BA9F4] mb-4 mt-10">{post.content?.heading1}</h3>
  <p className="mb-6 leading-relaxed text-[15px]">{post.content?.paragraph1}</p>
  <div className="w-full h-[250px] md:h-[350px] relative rounded-[20px] overflow-hidden my-8">
    <Image src={post.content?.secondaryImage || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80"} alt="Strategy" fill className="object-cover" unoptimized />
  </div>
  <h3 className="text-[22px] font-bold text-[#000b1e] mb-4">{post.content?.heading2}</h3>
  <p className="mb-4 text-[15px]">{post.content?.paragraph2}</p>
  <ul className="list-none pl-0 mb-8 space-y-3">
    {post.content?.list?.map((item, i) => (
      <li key={i} className="flex items-start gap-3">
        <CheckCircle2 className="text-[#3BA9F4] flex-shrink-0 mt-0.5" size={20} />
        <span className="text-[#000b1e] font-medium text-[15px]">{item}</span>
      </li>
    ))}
  </ul>
  <blockquote className="border-l-4 border-[#3BA9F4] bg-[#f2f8ff] p-6 rounded-r-xl my-8 italic text-[#000b1e] font-medium">
    "The best marketing doesn't feel like marketing. It feels like a genuine connection with your audience."
  </blockquote>

            </div>

            {/* Tags and Share */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-t border-b border-gray-200 py-6 mb-12 gap-6">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[#000b1e] mr-2">Tags:</span>
                {[
                  post.category, "Digital Marketing", "Strategy",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#f2f8ff] text-[#3BA9F4] text-[11px] font-semibold px-4 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-bold text-[#000b1e] mr-2">Share:</span>
                <button className="w-8 h-8 rounded-full bg-[#3BA9F4] text-white flex items-center justify-center hover:bg-[#000b1e] transition-colors">
                  <FaFacebookF size={14} />
                </button>
                <button className="w-8 h-8 rounded-full bg-[#3BA9F4] text-white flex items-center justify-center hover:bg-[#000b1e] transition-colors">
                  <FaLinkedinIn size={14} />
                </button>
                <button className="w-8 h-8 rounded-full bg-[#3BA9F4] text-white flex items-center justify-center hover:bg-[#000b1e] transition-colors">
                  <FaXTwitter size={14} />
                </button>
                <button className="w-8 h-8 rounded-full bg-[#3BA9F4] text-white flex items-center justify-center hover:bg-[#000b1e] transition-colors">
                  <LinkIcon size={14} />
                </button>
              </div>
            </div>

            {/* Author Box */}
            <div className="bg-[#f8f9fa] rounded-2xl p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-12">
              <Image
                src={post.author?.image || "https://i.pravatar.cc/150?u=priya"}
alt={post.author?.name}
width={80}
height={80}
className="rounded-full object-cover border-4 border-white shadow-sm shrink-0"
unoptimized
/>
<div className="text-center sm:text-left">
  <h4 className="text-[18px] font-bold text-[#000b1e] mb-1">{post.author?.name}</h4>
  <p className="text-[#5a7184] text-[13px] mb-3 font-medium">{post.author?.role}</p>
  <p className="text-[#5a7184] text-[14px] leading-relaxed">{post.author?.bio}</p>
              </div>
            </div>

            {/* Comments */}
            <div>
              <h3 className="text-[22px] font-bold text-[#3BA9F4] mb-8">
                {post.comments?.length || 0} Comments
              </h3>
              <div className="space-y-6">
                {post.comments?.map((comment: any, i: number) => (
                  <React.Fragment key={i}>
                    <div className="flex gap-4">
                      <Image
                        src={comment.image}
                        alt={comment.name}
                        width={50}
                        height={50}
                        className="rounded-full object-cover self-start shrink-0"
                        unoptimized
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h5 className="font-bold text-[#000b1e] text-[15px]">
                              {comment.name}
                            </h5>
                            <span className="text-[#5a7184] text-[12px] font-medium">
                              {comment.date}
                            </span>
                          </div>
                          <button className="text-[#3BA9F4] font-bold text-[13px] hover:underline">
                            Reply
                          </button>
                        </div>
                        <p className="text-[#5a7184] text-[14px]">
                          {comment.text}
                        </p>
                      </div>
                    </div>
                    {i < post.comments.length - 1 && (
                      <div className="h-px bg-gray-100 w-full" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - SIDEBAR */}
          <div className="lg:w-[30%] space-y-12 pt-4 sticky top-[150px] self-start z-0">
            {/* Latest Posts */}
            <div>
              <h3 className="text-[19px] font-bold text-[#000b1e] mb-5">
                {data.blog.sidebar?.latestPostsTitle || "Latest Posts"}
              </h3>
              <div className="space-y-6">
                {latestPosts.map((latestPost, i) => (
                  <Link
                    href={`/blog/${generateSlug(latestPost.title)}`}
                    key={i}
                    className="flex gap-4 items-center group cursor-pointer block"
                  >
                    <div className="w-[75px] h-[75px] rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={latestPost.image}
                        alt={latestPost.title}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        unoptimized
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#000b1e] text-[13px] leading-snug mb-1.5 group-hover:text-[#3BA9F4] transition-colors line-clamp-2">
                        {latestPost.title}
                      </h4>
                      <span className="text-[#5a7184] text-[11px] font-bold tracking-wide uppercase">
                        {latestPost.date}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-[19px] font-bold text-[#000b1e] mb-5">
                {data.blog.sidebar?.categoriesTitle || "Categories"}
              </h3>
              <ul className="space-y-4">
                {data.blog.categories?.map((cat: any, i: number) => {
                  const matchedPost =
                    posts.find(
                      (p) =>
                        p.category
                          .toLowerCase()
                          .includes(
                            cat.name.replace(" Marketing", "").toLowerCase(),
                          ) ||
                        cat.name
                          .toLowerCase()
                          .includes(p.category.toLowerCase()),
                    ) || posts[0];

                  return (
                    <li key={i}>
                      <Link
                        href={`/blog/${generateSlug(matchedPost.title)}`}
                        className="flex justify-between items-center group cursor-pointer"
                      >
                        <span className="text-[#5a7184] font-medium text-[14px] group-hover:text-[#3BA9F4] transition-colors">
                          {cat.name}
                        </span>
                        <span className="text-[#000b1e] font-bold text-[14px]">
                          {cat.count}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Popular Tags */}
            <div>
              <h3 className="text-[19px] font-bold text-[#000b1e] mb-5">
                {data.blog.sidebar?.popularTagsTitle || "Popular Tags"}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {data.blog.popularTags?.map((tag: string, i: number) => {
                  const matchedPost =
                    posts.find(
                      (p) =>
                        p.category.toLowerCase().includes(tag.toLowerCase()) ||
                        tag.toLowerCase().includes(p.category.toLowerCase()),
                    ) || posts[0];

                  return (
                    <Link
                      href={`/blog/${generateSlug(matchedPost.title)}`}
                      key={i}
                      className="bg-[#f2f8ff] text-[#5a7184] hover:bg-[#3BA9F4] hover:text-white transition-colors text-[12px] font-semibold px-4 py-2 rounded-full border border-transparent"
                    >
                      {tag}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
