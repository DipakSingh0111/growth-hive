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
      <AboutUs showCta={false} className="pb-4! sm:pb-6! md:pb-8!" />
      <WhyChooseUsSection variant="dark" />
      <div className="bg-white h-12 sm:h-16 md:h-20" />
    </>
  );
}
