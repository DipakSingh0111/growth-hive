export interface ImageObj {
  src: string;
  alt?: string;
}

export interface LinkObj {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdown?: { label: string; href: string }[];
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
  slug?: string;
}

export interface ServiceDetailObj {
  slug: string;
  title: string;
  highlight?: string;
  mainImage: string;
  description: string;
  whatWeDo: {
    description: string;
    cards: {
      title: string;
      description: string;
      image: string;
    }[];
  };
  challenge: {
    description: string;
    list: string[];
  };
}

export interface CaseStudyObj {
  category: string;
  title: string;
  description: string;
  image: string;
  slug?: string;
}

export interface CaseStudyDetailObj {
  slug: string;
  title: string;
  highlight?: string;
  client: string;
  industry: string;
  duration: string;
  description: string;
  mainImage: string;
  overview: {
    image: string;
    description: string;
  };
  challenge: {
    description: string;
    list: string[];
  };
  solution: {
    description: string;
    list: string[];
  };
  results: {
    description: string;
    stats: { value: string; label: string }[];
  };
  takeaway: {
    description: string;
    image: string;
  };
}

export interface TeamMemberObj {
  name: string;
  role: string;
  desc: string;
  image: string;
  gender: string;
  icon: string;
  slug?: string;
}

export interface BlogPostObj { [key: string]: any;
  category: string;
  date: string;
  title: string;
  description: string;
  image: string;
}

export interface GrowthHiveData { [key: string]: any;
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
    serviceDetails?: ServiceDetailObj[];
  };
  caseStudies: {
    badge: string;
    heading: HeadingObj;
    description: string;
    list: CaseStudyObj[];
    cta?: LinkObj;
    caseStudyDetails?: CaseStudyDetailObj[];
  };
  team: {
    badge: string;
    heading: HeadingObj;
    description: string;
    members: TeamMemberObj[];
  };
  blog: { [key: string]: any;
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
  missionAndVision?: {
    vision: {
      badge: string;
      heading: HeadingObj;
      description: string;
      image: string;
    };
    mission: {
      badge: string;
      heading: HeadingObj;
      description: string;
      image: string;
    };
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
  projects?: {
    badge: string;
    heading: HeadingObj;
    description: string;
    list: {
      category: string;
      title: string;
      description: string;
      image: string;
      icon: string;
    }[];
  };
  faq?: {
    badge: string;
    heading: HeadingObj;
    description: string;
    list: {
      question: string;
      answer: string;
    }[];
  };
  pricing?: {
    badge: string;
    heading: HeadingObj;
    description: string;
    features: {
      title: string;
      subtitle: string;
      icon: string;
    }[];
    plans: {
      id: string;
      title: string;
      description: string;
      price: string;
      period?: string;
      image: string;
      isPopular?: boolean;
      features: string[];
      button: {
        label: string;
        href: string;
        primary?: boolean;
      };
    }[];
  };
  legalPages?: Record<string, {
    heading: HeadingObj;
    description: string;
    policies: {
      title: string;
      content: string;
    }[];
  }>;
  clients?: {
    badge: string;
    heading: HeadingObj;
    description: string;
    subDescription: string;
    image: string;
    list: {
      id: number;
      src: string;
      alt: string;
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
