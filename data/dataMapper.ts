import rawData from "./growthHive.json";
import { GrowthHiveData } from "../types/growthHive";

const getGrowthHiveData = (): GrowthHiveData => {
  const data = rawData as any;
  const sections = data.categories?.GrowthHive?.sections;
  if (!sections) return data as GrowthHiveData;

  return {
    global: sections.Global?.variants?.GrowthHiveGlobal1 || data.global,
    topbar: sections.Topbar?.variants?.GrowthHiveTopbar1 || data.topbar,
    navbar: sections.Header?.variants?.GrowthHiveHeader1 || data.navbar,
    heroBanner:
      sections.HeroBanner?.variants?.GrowthHiveHeroBanner1 || data.heroBanner,
    aboutUs: sections.AboutUs?.variants?.GrowthHiveAboutUs1 || data.aboutUs,
    services: sections.Services?.variants?.GrowthHiveServices1 || data.services,
    caseStudies:
      sections.CaseStudies?.variants?.GrowthHiveCaseStudies1 ||
      data.caseStudies,
    team: sections.Team?.variants?.GrowthHiveTeam1 || data.team,
    blog: sections.BlogNews?.variants?.GrowthHiveBlogNews1 || data.blog,
    whyChooseUs:
      sections.WhyChooseUs?.variants?.GrowthHiveWhyChooseUs1 ||
      data.whyChooseUs,
    missionAndVision:
      sections.MissionAndVision?.variants?.GrowthHiveMissionVision1 ||
      data.missionAndVision,
    testimonials:
      sections.Testimonials?.variants?.GrowthHiveTestimonials1 ||
      data.testimonials,
    faq: sections.Faq?.variants?.GrowthHiveFaq1 || data.faq,
    pricing: sections.Pricing?.variants?.GrowthHivePricing1 || data.pricing,
    footer: sections.Footer?.variants?.GrowthHiveFooter1 || data.footer,
    projects: sections.Projects?.variants?.GrowthHiveProjects1 || data.projects,
    legalPages:
      sections.LegalPages?.variants?.GrowthHiveLegalPages1 || data.legalPages,
    clients: sections.Clients?.variants?.GrowthHiveClients1 || data.clients,
    industriesPage:
      sections.IndustriesPage?.variants?.GrowthHiveIndustriesPage1 ||
      data.industriesPage,
    teamPage: sections.TeamPage?.variants?.GrowthHiveTeamPage1 || data.teamPage,
    sitemapPage:
      sections.SitemapPage?.variants?.GrowthHiveSitemapPage1 ||
      data.sitemapPage,
  } as GrowthHiveData;
};

const mappedData = getGrowthHiveData();
export default mappedData;
