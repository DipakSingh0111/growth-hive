import React from "react";
import PageBanner from "@/components/common/PageBanner";
import WhyChooseUsSection from "@/components/common/WhyChooseUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function WhyChooseUsPage() {
  return (
    <>
      <PageBanner
        title="Why Choose Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Why Choose Us" }]}
      />
      <WhyChooseUsSection />
      <TestimonialsSection />
    </>
  );
}
