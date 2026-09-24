import AboutUs from "@/components/common/AboutUs";
import PageBanner from "@/components/common/PageBanner";
import WhyChooseUsSection from "@/components/common/WhyChooseUsSection";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title={
          <>
            About <span className="text-[#0099ff]">US</span>
          </>
        }
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <AboutUs />
      <WhyChooseUsSection />
    </>
  );
}
