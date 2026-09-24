import React from "react";
import PageBanner from "@/components/common/PageBanner";
import WhyChooseUsSection from "@/components/common/WhyChooseUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export const metadata = {
  title: "Why Choose Us | GrowthHive Digital Marketing",
  description:
    "Discover why GrowthHive is the perfect partner for your digital marketing success.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <PageBanner
        title="Why Choose Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Why Choose Us" }]}
      />
      <WhyChooseUsSection />
      <TestimonialsSection />
    </>
  );
}
