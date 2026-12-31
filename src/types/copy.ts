export type BusinessType = 'salon' | 'cafe' | 'clinic' | 'agency';

export type ToneProfile =
  | 'warm-local'
  | 'editorial-refined'
  | 'clinical-trust'
  | 'sharp-direct';

export type CtaGoal = 'booking' | 'contact' | 'enquiry';

export type CopySectionKey = 'homepage' | 'services' | 'cta' | 'seo';

export type AppView = 'studio' | 'preview' | 'prompt-logic' | 'library';

export interface ClientBrief {
  businessName: string;
  businessType: BusinessType;
  location: string;
  targetAudience: string;
  coreOffer: string;
  servicesInput: string;
  toneProfile: ToneProfile;
  ctaGoal: CtaGoal;
  proofPoint: string;
}

export interface ValuePillar {
  number: string;
  title: string;
  description: string;
}

export interface HomepageCopy {
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  valuePillars: ValuePillar[];
  trustStatement: string;
  aboutHeading: string;
  aboutParagraph: string;
}

export interface ServiceItem {
  number: string;
  name: string;
  durationOrScope: string;
  headline: string;
  description: string;
  benefitLine: string;
  ctaLabel: string;
}

export interface ServicesCopy {
  sectionHeading: string;
  sectionIntro: string;
  items: ServiceItem[];
}

export interface CtaCopy {
  sectionHeadline: string;
  supportingCopy: string;
  primaryButtonLabel: string;
  secondaryActionText: string;
  formPrompt: string;
  reassuranceNote: string;
  availabilityNote: string;
  contactChannels: {
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
  };
}

export interface SeoCopy {
  pageTitle: string;
  metaDescription: string;
  urlSlug: string;
}

export interface FrameworkNote {
  section: string;
  conversionGoal: string;
  promptRuleApplied: string;
}

export interface PromptLogicDoc {
  systemPrompt: string;
  structuredUserPrompt: string;
  frameworkNotes: FrameworkNote[];
  toneAdaptationRationale: string;
}

export interface WebsiteCopySet {
  id: string;
  createdAt: string;
  updatedAt: string;
  source: 'preset' | 'generated';
  brief: ClientBrief;
  homepage: HomepageCopy;
  services: ServicesCopy;
  cta: CtaCopy;
  seo: SeoCopy;
  promptLogic: PromptLogicDoc;
}
