import React from "react";
import PageBanner from "@/components/common/PageBanner";
import MissionVisionSection from "@/components/MissionVisionSection";

export const metadata = {
  title: "Mission & Vision | GrowthHive Digital Marketing",
  description: "Learn about the mission and vision driving GrowthHive to empower businesses in the digital landscape.",
};

export default function MissionVisionPage() {
  return (
    <>
      <PageBanner 
        title={
          <>
            Our <span className="text-[#0099ff]">Mission</span> & <span className="text-[#0099ff]">Vision</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Mission & Vision" }
        ]}
      />
      
      <MissionVisionSection />
    </>
  );
}
