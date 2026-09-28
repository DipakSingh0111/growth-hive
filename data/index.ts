
import siteData from "./growthHive.json";
export type SiteJson = typeof siteData;

const sections = siteData.categories.GrowthHive.sections;

export type SectionProps<T = unknown> = {
  data?: T;
  className?: string;
};

export type GlobalData =
  typeof sections.Global.variants.GrowthHiveGlobal1;
export type TopbarData =
  typeof sections.Topbar.variants.GrowthHiveTopbar1;
export type NavbarData =
  typeof sections.Header.variants.GrowthHiveHeader1;
export type HeroBannerData =
  typeof sections.HeroBanner.variants.GrowthHiveHeroBanner1;
export type AboutUsData =
  typeof sections.AboutUs.variants.GrowthHiveAboutUs1;
export type ServicesData =
  typeof sections.Services.variants.GrowthHiveServices1;
export type CaseStudiesData =
  typeof sections.CaseStudies.variants.GrowthHiveCaseStudies1;
export type TeamData =
  typeof sections.Team.variants.GrowthHiveTeam1;
export type BlogData =
  typeof sections.BlogNews.variants.GrowthHiveBlogNews1;
export type WhyChooseUsData =
  typeof sections.WhyChooseUs.variants.GrowthHiveWhyChooseUs1;
export type MissionVisionData =
  typeof sections.MissionAndVision.variants.GrowthHiveMissionVision1;
export type TestimonialsData =
  typeof sections.Testimonials.variants.GrowthHiveTestimonials1;
export type FaqData =
  typeof sections.Faq.variants.GrowthHiveFaq1;
export type PricingData =
  typeof sections.Pricing.variants.GrowthHivePricing1;
export type FooterData =
  typeof sections.Footer.variants.GrowthHiveFooter1;
export type ProjectsData =
  typeof sections.Projects.variants.GrowthHiveProjects1;
export type LegalPagesData =
  typeof sections.LegalPages.variants.GrowthHiveLegalPages1;
export type ClientsData =
  typeof sections.Clients.variants.GrowthHiveClients1;
export type IndustriesPageData =
  typeof sections.IndustriesPage.variants.GrowthHiveIndustriesPage1;
export type TeamPageData =
  typeof sections.TeamPage.variants.GrowthHiveTeamPage1;
export type SitemapPageData =
  typeof sections.SitemapPage.variants.GrowthHiveSitemapPage1;

/* Nested detail item types (slug pages) */
export type ServiceDetailData = ServicesData["serviceDetails"][number];
export type CaseStudyDetailData = CaseStudiesData["caseStudyDetails"][number];
export type BlogPostData = BlogData["posts"][number];
export type TeamMemberDetailData = TeamPageData["content"]["members"][number];
export type IndustryDetailData =
  IndustriesPageData["content"]["industries"][number];

export const site = {
  global: sections.Global.variants.GrowthHiveGlobal1,
  topbar: sections.Topbar.variants.GrowthHiveTopbar1,
  navbar: sections.Header.variants.GrowthHiveHeader1,
  heroBanner: sections.HeroBanner.variants.GrowthHiveHeroBanner1,
  aboutUs: sections.AboutUs.variants.GrowthHiveAboutUs1,
  services: sections.Services.variants.GrowthHiveServices1,
  caseStudies: sections.CaseStudies.variants.GrowthHiveCaseStudies1,
  team: sections.Team.variants.GrowthHiveTeam1,
  blog: sections.BlogNews.variants.GrowthHiveBlogNews1,
  whyChooseUs: sections.WhyChooseUs.variants.GrowthHiveWhyChooseUs1,
  missionAndVision:
    sections.MissionAndVision.variants.GrowthHiveMissionVision1,
  testimonials: sections.Testimonials.variants.GrowthHiveTestimonials1,
  faq: sections.Faq.variants.GrowthHiveFaq1,
  pricing: sections.Pricing.variants.GrowthHivePricing1,
  footer: sections.Footer.variants.GrowthHiveFooter1,
  projects: sections.Projects.variants.GrowthHiveProjects1,
  legalPages: sections.LegalPages.variants.GrowthHiveLegalPages1,
  clients: sections.Clients.variants.GrowthHiveClients1,
  industriesPage: sections.IndustriesPage.variants.GrowthHiveIndustriesPage1,
  teamPage: sections.TeamPage.variants.GrowthHiveTeamPage1,
  sitemapPage: sections.SitemapPage.variants.GrowthHiveSitemapPage1,
};

export type GrowthHiveData = typeof site;

export { siteData };

export default site;
