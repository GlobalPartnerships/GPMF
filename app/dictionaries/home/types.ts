export interface HomeDict {
  hero: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    headlinePart3: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: {
      value: string;
      label: string;
    }[];
    regions: string[];
    ratingLabel: string;
    verticalCaption: string;
  };
  trustedBy: {
    label: string;
    description?: string;
    brands: string[];
  };
  principles: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subtitle?: string;
    items: {
      number: string;
      badge?: string;
      title: string;
      problem?: string;
      whatWeDoLabel?: string;
      description: string;
      deliverables: string[];
      ctaLabel?: string;
    }[];
  };
  methodology: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    description: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
    quote?: {
      text: string;
      author: string;
    };
  };
  caseStudies: {
    eyebrow: string;
    headline: string;
    subtitle?: string;
    footnote?: string;
    cases: {
      number: string;
      category: string;
      title: string;
      description: string;
      cta: string;
      link: string;
    }[];
  };
  leadership: {
    eyebrow: string;
    headline: string;
    subtitle?: string;
    ctaLabel: string;
    cards: {
      name: string;
      role: string;
      bio: string;
      linkedin: string;
      linkedinLabel: string;
    }[];
  };
  legacy: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    description: string;
    ctaPlaceholder: string;
    ctaButton: string;
    note: string;
    triptych: {
      label: string;
      title: string;
      subtitle: string;
    }[];
  };
}
