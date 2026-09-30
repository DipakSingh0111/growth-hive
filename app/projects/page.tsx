import React from "react";
import PageBanner from "@/components/common/PageBanner";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata = {
  title: "Our Projects | GrowthHive Digital Marketing",
  description: "Explore our latest projects and see how we turn ideas into measurable growth across different industries.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        title={
          <>
            Our <span className="text-[#0099ff]">Projects</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Projects" }
        ]}
      />
      <ProjectsSection />
    </>
  );
}
