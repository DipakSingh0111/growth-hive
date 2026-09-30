import React from "react";
import PageBanner from "@/components/common/PageBanner";
import CaseStudiesSection from "@/components/CaseStudiesSection";

export const metadata = {
  title: "Case Studies | GrowthHive Digital Marketing",
  description: "Discover how we've helped brands across industries achieve their goals with creative strategies and measurable results.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageBanner
        title={
          <>
            Case <span className="text-[#0099ff]">Studies</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Case Studies" }
        ]}
      />
      <CaseStudiesSection />
    </>
  );
}
