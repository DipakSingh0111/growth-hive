import React from "react";
import Blog from "@/components/Blog";
import PageBanner from "@/components/common/PageBanner";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageBanner
        title={
          <>
            Blo<span className="text-[#0099ff]">g</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />
      <Blog />
    </main>
  );
}
