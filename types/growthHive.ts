export interface ImageObj {
  src: string;
  alt?: string;
}

export interface LinkObj {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface SocialObj {
  name: string;
  url: string;
  icon: string;
}

export interface HeadingObj {
  main: string;
  highlight?: string;
}

export interface FeatureObj {
  title: string;
  description?: string;
  subtitle?: string;
  icon: string;
  image?: string;
}

export interface CaseStudyObj {
  category: string;
  title: string;
  description: string;
  image: string;
}

export interface TeamMemberObj {
  name: string;
  role: string;
  desc: string;
  image: string;
  gender: string;
  icon: string;
}

export interface BlogPostObj {
  category: string;
  date: string;
  title: string;
  description: string;
  image: string;
}

export interface GrowthHiveData {
  global: {
    companyName: string;
    logo: ImageObj;
    contact: {
      address: string;
      phone: string;
      email: string;
    };
    socials: SocialObj[];
  };
  topbar: {
    hours: string;
  };
  navbar: {
    menu: LinkObj[];
    cta: LinkObj;
  };
  heroBanner: {
    badge: string;
    heading: HeadingObj;
    description: string;
    features: FeatureObj[];
    image: ImageObj;
  };
  aboutUs: {
    badge: string;
    heading: HeadingObj;
    description: string;
    image: ImageObj;
    features: FeatureObj[];
    cta: LinkObj;
  };
  services: {
    badge: string;
    heading: HeadingObj;
    description: string;
    list: FeatureObj[];
  };
  caseStudies: {
    badge: string;
    heading: HeadingObj;
    description: string;
    list: CaseStudyObj[];
    cta: LinkObj;
  };
  team: {
    badge: string;
    heading: HeadingObj;
    description: string;
    members: TeamMemberObj[];
  };
  blog: {
    badge: string;
    heading: HeadingObj;
    description: string;
    posts: BlogPostObj[];
  };
  whyChooseUs?: {
    heading: HeadingObj;
    description: string;
    image: ImageObj;
    features: FeatureObj[];
  };
  testimonials?: {
    badge: string;
    heading: HeadingObj;
    description: string;
    list: {
      name: string;
      role: string;
      quote: string;
      image: string;
      rating: number;
    }[];
  };
  footer: {
    description: string;
    quickLinks: LinkObj[];
    services: LinkObj[];
    resources: LinkObj[];
    image: ImageObj;
    copyright: string;
  };
}
