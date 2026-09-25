import HeroBanner from "../components/HeroBanner";
import AboutUs from "../components/common/AboutUs";
import Services from "../components/Services";
import CaseStudies from "../components/CaseStudies";
import Team from "../components/Team";
import Blog from "../components/Blog";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <AboutUs />
      <Services />
      <CaseStudies />
      <Team />
      <Blog limit={3} />
    </main>
  );
}
