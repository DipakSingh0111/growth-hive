import React from "react";
import PageBanner from "@/components/common/PageBanner";
import ServicesSection from "@/components/ServicesSection";

export const metadata = {
  title: "Our Services | GrowthHive Digital Marketing",
  description: "Explore our comprehensive digital marketing services designed to help your brand grow and succeed.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner 
        title={
          <>
            Our <span className="text-[#0099ff]">Services</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" }
        ]}
      />
      
      <ServicesSection />
    </>
  );
}
