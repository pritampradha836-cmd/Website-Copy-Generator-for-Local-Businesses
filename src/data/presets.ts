import type {
  BusinessType,
  CtaGoal,
  ToneProfile,
  WebsiteCopySet,
} from '../types/copy';

export const BUSINESS_META: Record<
  BusinessType,
  {
    label: string;
    shortLabel: string;
    defaultTone: ToneProfile;
    defaultCta: CtaGoal;
    heroImage: string;
    heroAlt: string;
    serviceImage: string;
    serviceAlt: string;
    toneSignature: string;
    vocabFocus: string;
    trustCue: string;
    ctaPattern: string;
  }
> = {
  salon: {
    label: 'Hair & Beauty Salon',
    shortLabel: 'Salon',
    defaultTone: 'editorial-refined',
    defaultCta: 'booking',
    heroImage: '/src/assets/images/preset_salon_hero_1798723566585.jpg',
    heroAlt: 'Bright contemporary hair salon with oak styling stations and arched mirrors',
    serviceImage: '/src/assets/images/constraint_services_salon_1798723851441.jpg',
    serviceAlt: 'Styling shears, wide-tooth comb, botanical oil bottle, and folded linen towel on travertine stone',
    toneSignature: 'Calm, confident, tactile',
    vocabFocus: 'Grow-out, texture, low-maintenance cut, consultation, ammonia-free color',
    trustCue: 'Time allocated properly, honest consultation before scissors touch hair',
    ctaPattern: 'Book Appointment / Reserve a Consultation',
  },
  cafe: {
    label: 'Neighborhood Cafe',
    shortLabel: 'Cafe',
    defaultTone: 'warm-local',
    defaultCta: 'contact',
    heroImage: '/src/assets/images/preset_cafe_hero_1798723567590.jpg',
    heroAlt: 'Neighborhood specialty coffee bar bathed in morning light with pastries on display',
    serviceImage: '/src/assets/images/constraint_services_cafe_1798723854180.jpg',
    serviceAlt: 'Pour-over coffee carafe beside ceramic cups and fresh butter croissants on stone counter',
    toneSignature: 'Warm, grounded, unhurried',
    vocabFocus: 'House-baked, seasonal roast, morning rush, patio tables, sourdough',
    trustCue: 'Daily bake schedule, consistent espresso, welcoming regulars and remote workers',
    ctaPattern: 'See Today’s Menu / Find Us on Alder St',
  },
  clinic: {
    label: 'Dental & Health Clinic',
    shortLabel: 'Clinic',
    defaultTone: 'clinical-trust',
    defaultCta: 'booking',
    heroImage: '/src/assets/images/preset_clinic_hero_1798723566740.jpg',
    heroAlt: 'Modern dental and wellness clinic reception with pale birch cabinetry and calm daylight',
    serviceImage: '/src/assets/images/constraint_services_clinic_1798723853182.jpg',
    serviceAlt: 'Calm consultation desk with clipboard, glass of water, and frosted glass daylight door',
    toneSignature: 'Reassuring, transparent, plain-English',
    vocabFocus: 'No-rush exams, upfront fees, gentle care, insurance check, same-week relief',
    trustCue: 'Clear treatment options before starting, calm environment for anxious patients',
    ctaPattern: 'Book First Visit / Call About Urgent Care',
  },
  agency: {
    label: 'Digital & Creative Agency',
    shortLabel: 'Agency',
    defaultTone: 'sharp-direct',
    defaultCta: 'enquiry',
    heroImage: '/src/assets/images/preset_agency_hero_1798723566517.jpg',
    heroAlt: 'Boutique digital agency studio with daylight windows and oak strategy table',
    serviceImage: '/src/assets/images/constraint_enquiry_cta_1798723852634.jpg',
    serviceAlt: 'Strategy table with folded layout wireframes, laptop, and notebook sketch',
    toneSignature: 'Crisp, specific, outcome-led',
    vocabFocus: 'Conversion rate, fixed scope, senior team, turnaround, qualified leads',
    trustCue: 'Direct access to senior makers, clear weekly milestones, measurable goals',
    ctaPattern: 'Send Project Brief / Book a Scoping Call',
  },
};

export const TONE_LABELS: Record<
  ToneProfile,
  { label: string; description: string; image: string; imageAlt: string }
> = {
  'warm-local': {
    label: 'Warm & Neighborly',
    description: 'Inviting, human prose suited to cafes, bakeries, and community shops.',
    image: '/src/assets/images/constraint_services_cafe_1798723854180.jpg',
    imageAlt: 'Warm sunlit pour-over coffee and pastries representing approachable local tone',
  },
  'editorial-refined': {
    label: 'Calm & Editorial',
    description: 'Restrained, crafted language suited to salons, studios, and boutiques.',
    image: '/src/assets/images/constraint_services_salon_1798723851441.jpg',
    imageAlt: 'Minimalist salon shears and linen representing calm editorial tone',
  },
  'clinical-trust': {
    label: 'Clear & Reassuring',
    description: 'Transparent, plain-English guidance suited to clinics and practices.',
    image: '/src/assets/images/constraint_services_clinic_1798723853182.jpg',
    imageAlt: 'Bright calm consultation desk representing transparent reassuring tone',
  },
  'sharp-direct': {
    label: 'Crisp & Direct',
    description: 'Outcome-first commercial prose suited to agencies and B2B services.',
    image: '/src/assets/images/constraint_enquiry_cta_1798723852634.jpg',
    imageAlt: 'Clean strategy wireframes and laptop representing direct outcome-led tone',
  },
};

export const CTA_GOAL_LABELS: Record<
  CtaGoal,
  { label: string; description: string; image: string; imageAlt: string }
> = {
  booking: {
    label: 'Booking',
    description: 'Drive scheduled appointments or table reservations.',
    image: '/src/assets/images/constraint_booking_cta_1798723851920.jpg',
    imageAlt: 'Open linen appointment book on a sunlit reception desk',
  },
  contact: {
    label: 'Contact',
    description: 'Encourage calls, walk-ins, directions, or quick questions.',
    image: '/src/assets/images/constraint_contact_cta_1798723850382.jpg',
    imageAlt: 'Welcoming timber storefront doorway bathed in morning light',
  },
  enquiry: {
    label: 'Enquiry',
    description: 'Capture qualified project briefs, quotes, or availability checks.',
    image: '/src/assets/images/constraint_enquiry_cta_1798723852634.jpg',
    imageAlt: 'Oak strategy table with project wireframes and scoping notes',
  },
};

export const PRESET_COPY_SETS: WebsiteCopySet[] = [
  {
    id: 'preset-salon-linden',
    createdAt: '2026-12-12T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    source: 'preset',
    brief: {
      businessName: 'Linden & Shear',
      businessType: 'salon',
      location: 'Southbank, Portland',
      targetAudience: 'Busy professionals who want haircuts and color that look good eight weeks later',
      coreOffer: 'Unrushed dry-cutting and lived-in color designed to grow out cleanly with minimal daily styling.',
      servicesInput: 'Precision Haircut & Finish, Lived-In Balayage, Gloss & Root Refresh, Restorative Scalp Treatment',
      toneProfile: 'editorial-refined',
      ctaGoal: 'booking',
      proofPoint: '60-minute haircut appointments with zero double-booking since 2019.',
    },
    homepage: {
      heroKicker: 'Southbank, Portland · By Appointment',
      heroHeadline: 'Haircuts built to grow out cleanly',
      heroSubheadline:
        'Unrushed dry cuts and soft, low-maintenance color tailored to how your hair actually moves — so mornings take five minutes, not forty.',
      primaryCtaLabel: 'Book Appointment',
      secondaryCtaLabel: 'View Service Menu',
      valuePillars: [
        {
          number: '01',
          title: 'Honest consultations first',
          description:
            'Every visit starts with ten quiet minutes reviewing your routine, hair texture, and realistic maintenance before we pick up scissors.',
        },
        {
          number: '02',
          title: 'One client at a time',
          description:
            'We reserve a full hour for every cut and never squeeze in double-bookings while your color processes.',
        },
        {
          number: '03',
          title: 'Color that fades softly',
          description:
            'Ammonia-free glosses and hand-painted placement prevent harsh grow-out lines and stretch time between salon trips.',
        },
      ],
      trustStatement: 'Independent six-chair studio in Southbank. Zero double-booking since 2019.',
      aboutHeading: 'A calm room with daylight and real schedules',
      aboutParagraph:
        'Linden & Shear opened on Alder Way for people tired of loud floors, rushed blowouts, and cuts that lose shape after two washes. Our stylists focus on wearable shape and healthy hair so your appointment feels restorative and pays off for months.',
    },
    services: {
      sectionHeading: 'Services tailored to low-effort mornings',
      sectionIntro:
        'Pricing is flat-rate by service time with no surprise add-on fees at the front desk. Consultations are always included.',
      items: [
        {
          number: '01',
          name: 'Precision Haircut & Finish',
          durationOrScope: '60 min · From $85',
          headline: 'Shaped dry, refined wet, built for your natural texture',
          description:
            'Includes a thorough consultation, wash with botanical cleanser, customized cut, and practical styling notes you can repeat at home. Works across straight, wavy, and curly hair types.',
          benefitLine: 'Holds its shape neatly for 8 to 10 weeks between trims.',
          ctaLabel: 'Book Haircut',
        },
        {
          number: '02',
          name: 'Lived-In Balayage',
          durationOrScope: '180 min · From $240',
          headline: 'Hand-painted dimension with zero harsh regrowth lines',
          description:
            'Soft ribbons of light placed to frame your face and blend directly into your natural base. Includes bond-building treatment, custom toner gloss, and finished style.',
          benefitLine: 'Designed for effortless 12 to 16 week refresh cycles.',
          ctaLabel: 'Book Balayage',
        },
        {
          number: '03',
          name: 'Gloss & Root Refresh',
          durationOrScope: '90 min · From $140',
          headline: 'Restore shine and neutralize brass between full color',
          description:
            'A gentle, ammonia-free glaze cools unwanted warmth and evens mid-lengths while covering grays seamlessly at the part line. Ideal for maintaining dimensional color without heavy lifting.',
          benefitLine: 'Leaves hair visibly smoother in half the time of a full highlight.',
          ctaLabel: 'Book Refresh',
        },
        {
          number: '04',
          name: 'Restorative Scalp Treatment',
          durationOrScope: '45 min · $75',
          headline: 'Clear buildup and calm dryness at the follicle',
          description:
            'Warm oil massage, gentle exfoliation, and steam infusion to reset irritated or weighed-down scalps. Available standalone or paired onto any haircut appointment.',
          benefitLine: 'Lightweight volume from the root with lasting hydration.',
          ctaLabel: 'Book Treatment',
        },
      ],
    },
    cta: {
      sectionHeadline: 'Ready for a cut that works on busy mornings?',
      supportingCopy:
        'Pick a stylist and time online in under a minute. New guests can also book a complimentary 15-minute color consultation before committing.',
      primaryButtonLabel: 'Book Appointment',
      secondaryActionText: 'Unsure which service fits? Send a photo by email.',
      formPrompt: 'Request a first-visit recommendation',
      reassuranceNote: 'Free rescheduling up to 24 hours before your appointment.',
      availabilityNote: 'Tuesday – Saturday, 9:00 AM to 6:30 PM',
      contactChannels: {
        phoneLabel: '(503) 555-0148',
        emailLabel: 'desk@lindenandshear.example',
        addressLabel: '418 Alder Way, Southbank, Portland',
      },
    },
    seo: {
      pageTitle: 'Linden & Shear | Dry Haircuts & Lived-In Color in Southbank',
      metaDescription:
        'Calm neighborhood hair salon in Southbank, Portland offering unrushed 60-minute haircuts, ammonia-free glosses, and low-maintenance balayage. Book online.',
      urlSlug: '/southbank-hair-salon',
    },
    promptLogic: {
      systemPrompt: [
        'You are a senior conversion copywriter specializing in local business websites.',
        'Business category: Hair & Beauty Salon.',
        'Voice directive: Calm, assured, minimal, and understated. Precise craft vocabulary, clean cadence, confident restraint without hype.',
        'Hard writing guardrails:',
        '- Avoid filler buzzwords ("elevate", "unlock", "seamless", "bespoke").',
        '- Keep hero headlines 5–10 words with a concrete daily benefit.',
        '- Pair every CTA label with the exact booking outcome.',
      ].join('\n'),
      structuredUserPrompt: [
        '### Client Brief',
        '- Business Name: Linden & Shear',
        '- Business Type: Hair & Beauty Salon',
        '- Location: Southbank, Portland',
        '- Target Audience: Busy professionals who want haircuts and color that look good eight weeks later',
        '- Core Offer: Unrushed dry-cutting and lived-in color designed to grow out cleanly with minimal daily styling.',
        '- Services: Precision Haircut & Finish, Lived-In Balayage, Gloss & Root Refresh, Restorative Scalp Treatment',
        '- Primary CTA Goal: Direct online appointment booking',
        '- Proof Point: 60-minute haircut appointments with zero double-booking since 2019.',
      ].join('\n'),
      frameworkNotes: [
        {
          section: 'Homepage Hero',
          conversionGoal: 'State the tangible outcome inside 3 seconds',
          promptRuleApplied: 'Lead with "grow out cleanly" instead of generic "luxury hair experience."',
        },
        {
          section: 'Services List',
          conversionGoal: 'Reduce price anxiety and explain time needed',
          promptRuleApplied: 'Pair every service with duration, starting rate, and maintenance cycle.',
        },
        {
          section: 'CTA Section',
          conversionGoal: 'Lower commitment barrier for first-time guests',
          promptRuleApplied: 'Offer a 15-minute color consultation and state the 24-hour reschedule rule.',
        },
        {
          section: 'Tone Calibration',
          conversionGoal: 'Reflect a calm six-chair editorial studio',
          promptRuleApplied: 'Short declarative sentences; banned exclamation marks and hype adjectives.',
        },
      ],
      toneAdaptationRationale:
        'Local salon visitors hesitate over rushed service and surprise fees. Replacing luxury clichés with calm specifics (60-minute slots, 8–10 week grow-out, flat pricing) builds trust immediately.',
    },
  },
  {
    id: 'preset-cafe-alder',
    createdAt: '2026-12-10T10:30:00.000Z',
    updatedAt: '2026-12-10T10:30:00.000Z',
    source: 'preset',
    brief: {
      businessName: 'Alder Street Roasters',
      businessType: 'cafe',
      location: 'Eastside, Seattle',
      targetAudience: 'Neighborhood regulars, morning commuters, and remote workers looking for great coffee and fresh pastry',
      coreOffer: 'Small-batch seasonal espresso and laminated pastries baked fresh at 6:00 AM every morning.',
      servicesInput: 'Daily Espresso & Pour-Over Bar, House-Baked Pastries, Weekend Brunch Plates, Whole-Bean Subscriptions & Office Catering',
      toneProfile: 'warm-local',
      ctaGoal: 'contact',
      proofPoint: 'Baking from scratch every morning since 2021 with milk from a local Washington creamery.',
    },
    homepage: {
      heroKicker: 'Eastside, Seattle · Open Daily 7 AM – 4 PM',
      heroHeadline: 'Hot espresso and warm pastry every morning',
      heroSubheadline:
        'A bright neighborhood counter roasting seasonal beans in small batches and pulling fresh croissants out of the oven before your alarm goes off.',
      primaryCtaLabel: 'Find Us & Hours',
      secondaryCtaLabel: 'Browse Menu',
      valuePillars: [
        {
          number: '01',
          title: 'Roasted two blocks away',
          description:
            'We roast balanced, sweet seasonal lots every Tuesday so your flat white or drip cup tastes crisp, never bitter.',
        },
        {
          number: '02',
          title: 'Baked fresh at 6:00 AM',
          description:
            'Cultured butter croissants, cardamom knots, and rosemary focaccia hit the front case warm — when a tray sells out, it is gone until tomorrow.',
        },
        {
          number: '03',
          title: 'Made for lingering or rushing',
          description:
            'Order at the quick walk-up window for your commute, or pull up a sunlit oak table with strong Wi-Fi and plenty of outlets.',
        },
      ],
      trustStatement: 'Scratch bakery and small-batch roaster on East Alder since 2021.',
      aboutHeading: 'A neighborhood third place with real coffee',
      aboutParagraph:
        'Alder Street Roasters started as a weekend pastry pop-up and grew into the block’s morning living room. We partner with a Washington creamery, pay transparent farm-gate prices for green coffee, and remember how you take your cup.',
    },
    services: {
      sectionHeading: 'What’s on the bar and in the oven',
      sectionIntro:
        'Simple ingredients, brewed carefully. Oat, almond, and whole local milk are always on hand.',
      items: [
        {
          number: '01',
          name: 'Espresso & Pour-Over Bar',
          durationOrScope: 'Daily · 7:00 AM – 4:00 PM',
          headline: 'Balanced espresso drinks and rotating single-origin filters',
          description:
            'Classic cappuccinos, cortados, and seasonal syrups made in-house from real vanilla and citrus peel. Ask the barista what is brewing on pour-over for brighter, tea-like notes.',
          benefitLine: 'Consistent, sweet espresso even before the 8 AM rush clears.',
          ctaLabel: 'See Coffee Menu',
        },
        {
          number: '02',
          name: 'House-Baked Pastries',
          durationOrScope: 'Fresh Daily · Until Sold Out',
          headline: 'Crisp laminated layers shaped and proofed overnight',
          description:
            'Expect butter croissants, pain au chocolat, flaky savory hand pies, and rotating fruit galettes matched to Pacific Northwest harvests. Pre-orders accepted for boxes of six or more.',
          benefitLine: 'Baked fresh every dawn instead of shipped in frozen.',
          ctaLabel: 'Order Pastry Box',
        },
        {
          number: '03',
          name: 'Morning & Lunch Plates',
          durationOrScope: 'Served 7:30 AM – 2:30 PM',
          headline: 'Hearty sourdough toast and warm breakfast sandwiches',
          description:
            'Built on our thick-cut country loaf with soft-scrambled eggs, sharp white cheddar, roasted seasonal vegetables, and house herb oil. Quick enough for a weekday break.',
          benefitLine: 'Real lunch food alongside specialty coffee without the wait.',
          ctaLabel: 'Check Hours',
        },
        {
          number: '04',
          name: 'Office Coffee & Pastry Catering',
          durationOrScope: '24-hour Notice · Local Delivery',
          headline: 'Fresh brew carafes and pastry platters for team mornings',
          description:
            'Insulated airpots serving 12 cups each with cups, lids, milk, and warm pastry assortments delivered directly to offices across Eastside and downtown Seattle.',
          benefitLine: 'Replaces lukewarm chain coffee with something your team looks forward to.',
          ctaLabel: 'Ask About Catering',
        },
      ],
    },
    cta: {
      sectionHeadline: 'Stop by tomorrow morning before the croissants go',
      supportingCopy:
        'Need directions, today’s pastry lineup, or a catering drop-off for Friday’s meeting? Reach out or drop straight by the corner of 14th and Alder.',
      primaryButtonLabel: 'Send a Quick Note',
      secondaryActionText: 'Walk-ins welcome every day from 7:00 AM.',
      formPrompt: 'Ask about catering or pastry pre-orders',
      reassuranceNote: 'We reply to every catering note before 3:00 PM the same day.',
      availabilityNote: 'Monday – Sunday, 7:00 AM to 4:00 PM',
      contactChannels: {
        phoneLabel: '(206) 555-0192',
        emailLabel: 'hello@alderroasters.example',
        addressLabel: '1402 E Alder Street, Seattle',
      },
    },
    seo: {
      pageTitle: 'Alder Street Roasters | Coffee & Scratch Bakery in Eastside Seattle',
      metaDescription:
        'Neighborhood specialty coffee bar and scratch bakery in Eastside Seattle. Small-batch espresso, daily laminated pastries, and office catering.',
      urlSlug: '/eastside-coffee-bakery',
    },
    promptLogic: {
      systemPrompt: [
        'You are a senior conversion copywriter specializing in local business websites.',
        'Business category: Independent Neighborhood Cafe.',
        'Voice directive: Warm, welcoming, neighborly, and grounded. Short sentences, sensory local detail, zero stiffness or corporate jargon.',
        'Guardrails: Use concrete sensory words (warm, butter, crisp, balanced) without pretentious coffee snobbery.',
      ].join('\n'),
      structuredUserPrompt: [
        '### Client Brief',
        '- Business Name: Alder Street Roasters',
        '- Business Type: Neighborhood Cafe',
        '- Location: Eastside, Seattle',
        '- Core Offer: Small-batch seasonal espresso and laminated pastries baked fresh at 6:00 AM every morning.',
        '- Primary CTA Goal: Low-friction contact, walk-in directions, and catering enquiries.',
      ].join('\n'),
      frameworkNotes: [
        {
          section: 'Homepage Hero',
          conversionGoal: 'Create immediate appetite and local familiarity',
          promptRuleApplied: 'Anchor on time and freshness ("before your alarm goes off") rather than abstract roasting jargon.',
        },
        {
          section: 'Services List',
          conversionGoal: 'Cover both daily foot traffic and higher-margin catering',
          promptRuleApplied: 'Include explicit hours and 24-hour notice for office trays.',
        },
        {
          section: 'CTA Section',
          conversionGoal: 'Make visiting or ordering boxes effortless',
          promptRuleApplied: 'Pair physical corner address with same-day reply guarantee on catering.',
        },
        {
          section: 'Tone Calibration',
          conversionGoal: 'Feel like a friendly regular counter, not an elitist lab',
          promptRuleApplied: 'Avoid intimidating tasting jargon; focus on comfort and dependability.',
        },
      ],
      toneAdaptationRationale:
        'Cafe websites win when they remove friction: when are you open, where are you, what tastes great, and can I order pastries for my office? Friendly concrete phrasing beats poetic fluff.',
    },
  },
  {
    id: 'preset-clinic-northbridge',
    createdAt: '2026-12-08T14:00:00.000Z',
    updatedAt: '2026-12-08T14:00:00.000Z',
    source: 'preset',
    brief: {
      businessName: 'Northbridge Dental Care',
      businessType: 'clinic',
      location: 'Northbridge, Austin',
      targetAudience: 'Families and adults who put off dentist visits due to anxiety or confusing billing',
      coreOffer: 'Calm, no-rush preventive and restorative dentistry with written fee estimates before treatment begins.',
      servicesInput: 'Preventive Exams & Cleanings, Gentle Emergency Appointments, Invisalign & Clear Aligners, Restorative Crowns & Fillings',
      toneProfile: 'clinical-trust',
      ctaGoal: 'booking',
      proofPoint: 'Accepts most major PPO plans and holds same-week emergency openings.',
    },
    homepage: {
      heroKicker: 'Northbridge, Austin · Accepting New Patients',
      heroHeadline: 'Gentle dental care with no surprises',
      heroSubheadline:
        'Calm, unrushed checkups and clear written costs before we start any treatment — built for families and adults who want straightforward dentistry.',
      primaryCtaLabel: 'Book First Visit',
      secondaryCtaLabel: 'Call About Urgent Care',
      valuePillars: [
        {
          number: '01',
          title: 'Written estimates upfront',
          description:
            'We verify your insurance benefits before your chair time and explain every option in plain English so you never guess what a visit will cost.',
        },
        {
          number: '02',
          title: 'Built for nervous patients',
          description:
            'Longer appointment windows, gentle numbing techniques, and the ability to pause whenever you raise a hand make every visit predictable.',
        },
        {
          number: '03',
          title: 'Same-week urgent care',
          description:
            'A cracked tooth or sudden ache should not wait two weeks. We protect dedicated afternoon slots each day for urgent relief.',
        },
      ],
      trustStatement: 'Most major PPO plans accepted. Transparent self-pay options available.',
      aboutHeading: 'Dentistry explained without pressure',
      aboutParagraph:
        'Northbridge Dental Care was designed around a simple promise: treat patients the way we want our own families treated. We show you digital X-rays side by side, distinguish what needs attention today from what can safely wait, and never push cosmetic extras you did not ask for.',
    },
    services: {
      sectionHeading: 'Clear treatment options for every stage',
      sectionIntro:
        'From routine six-month cleanings to urgent repairs, every plan starts with a calm diagnostic conversation.',
      items: [
        {
          number: '01',
          name: 'Preventive Exams & Cleanings',
          durationOrScope: '60 min · New & Returning',
          headline: 'Thorough hygiene visits that catch small issues early',
          description:
            'Includes low-radiation digital X-rays, gentle ultrasonic cleaning, gum health check, and oral cancer screening. You leave with a plain-English summary of what looks healthy and what to watch.',
          benefitLine: 'Protects long-term comfort and keeps bigger dental bills away.',
          ctaLabel: 'Book Cleaning',
        },
        {
          number: '02',
          name: 'Same-Week Emergency Care',
          durationOrScope: 'Urgent Slots · Mon – Fri',
          headline: 'Prompt relief for toothaches, chips, and lost crowns',
          description:
            'Call before 11:00 AM and our front desk will work to fit you in the same day or next business morning. We focus first on getting you out of pain and stabilizing the tooth.',
          benefitLine: 'Fast diagnosis with honest next steps and cost clarity.',
          ctaLabel: 'Request Urgent Slot',
        },
        {
          number: '03',
          name: 'Clear Aligners & Bite Balance',
          durationOrScope: 'Custom Plan · 6–14 Months',
          headline: 'Subtle straightening planned with digital 3D scans',
          description:
            'Removable clear trays gently align crowding and bite wear without metal brackets. Check-ins take 15 minutes every six weeks, with financing spread across your treatment timeline.',
          benefitLine: 'Eat normally and brush easily while improving bite comfort.',
          ctaLabel: 'Book Consultation',
        },
        {
          number: '04',
          name: 'Tooth-Colored Fillings & Crowns',
          durationOrScope: 'Single or Two-Visit Care',
          headline: 'Natural-looking repairs engineered for daily chewing',
          description:
            'Mercury-free composite fillings and durable ceramic crowns matched precisely to your surrounding teeth. We numb gently and check comfort continuously throughout the appointment.',
          benefitLine: 'Strong, natural protection that blends invisibly with your smile.',
          ctaLabel: 'Discuss Repair',
        },
      ],
    },
    cta: {
      sectionHeadline: 'Schedule a calm first visit this week',
      supportingCopy:
        'Book online in two minutes or call our desk with insurance questions. We will confirm your benefits before you ever step into the waiting room.',
      primaryButtonLabel: 'Book First Visit',
      secondaryActionText: 'Experiencing pain today? Call us directly for priority scheduling.',
      formPrompt: 'Request an appointment or insurance check',
      reassuranceNote: 'No deposit required to reserve a new-patient exam.',
      availabilityNote: 'Monday – Friday, 8:00 AM to 5:00 PM',
      contactChannels: {
        phoneLabel: '(512) 555-0164',
        emailLabel: 'care@northbridgedental.example',
        addressLabel: '820 Northbridge Blvd, Suite 200, Austin',
      },
    },
    seo: {
      pageTitle: 'Northbridge Dental Care | Gentle Family Dentist in Austin',
      metaDescription:
        'Calm, no-rush dental clinic in Northbridge, Austin. Upfront written cost estimates, same-week emergency openings, and PPO insurance accepted.',
      urlSlug: '/northbridge-family-dentist',
    },
    promptLogic: {
      systemPrompt: [
        'You are a senior conversion copywriter specializing in local business websites.',
        'Business category: Local Dental / Health Clinic.',
        'Voice directive: Clear, reassuring, calm, and transparent. Plain-English explanations, zero fear-mongering, emphasis on gentle process.',
        'Guardrails: Never diagnose, promise guaranteed medical cures, or exaggerate urgency.',
      ].join('\n'),
      structuredUserPrompt: [
        '### Client Brief',
        '- Business Name: Northbridge Dental Care',
        '- Location: Northbridge, Austin',
        '- Target Audience: Families and adults who put off dentist visits due to anxiety or confusing billing',
        '- Core Offer: Calm, no-rush care with written fee estimates before treatment begins.',
        '- Proof Point: Accepts most major PPO plans and holds same-week emergency openings.',
      ].join('\n'),
      frameworkNotes: [
        {
          section: 'Homepage Hero',
          conversionGoal: 'Address dental anxiety and billing fear immediately',
          promptRuleApplied: 'Headline promises "no surprises" backed directly by written cost estimates.',
        },
        {
          section: 'Services List',
          conversionGoal: 'Explain clinical procedures in reassuring everyday terms',
          promptRuleApplied: 'Replaced Latin medical jargon with plain-English outcome sentences.',
        },
        {
          section: 'CTA Section',
          conversionGoal: 'Separate routine bookings from urgent pain calls',
          promptRuleApplied: 'Primary button books online; secondary text routes pain patients straight to phone.',
        },
        {
          section: 'Tone Calibration',
          conversionGoal: 'Build immediate medical trustworthiness',
          promptRuleApplied: 'Calm, respectful phrasing; removed sales urgency and exclamation marks.',
        },
      ],
      toneAdaptationRationale:
        'Patients choose clinics when they feel respected and safe from surprise bills. Transparency about fees, appointment length, and pain management converts far better than smiling stock-photo slogans.',
    },
  },
  {
    id: 'preset-agency-harborline',
    createdAt: '2026-12-05T16:15:00.000Z',
    updatedAt: '2026-12-05T16:15:00.000Z',
    source: 'preset',
    brief: {
      businessName: 'Harborline Digital',
      businessType: 'agency',
      location: 'Chicago & Remote',
      targetAudience: 'Founders and marketing leads at B2B service firms whose websites get traffic but few enquiries',
      coreOffer: 'Senior-led web design, conversion copywriting, and landing-page systems shipped on fixed 4-to-6-week timelines.',
      servicesInput: 'Conversion Website Redesigns, Website Copy & Messaging Strategy, High-Intent Landing Pages, Technical SEO & Analytics Setup',
      toneProfile: 'sharp-direct',
      ctaGoal: 'enquiry',
      proofPoint: 'Fixed-scope engagements led directly by senior partners, with weekly Loom progress reviews.',
    },
    homepage: {
      heroKicker: 'Harborline Digital · Chicago & Remote',
      heroHeadline: 'Websites built to turn visitors into enquiries',
      heroSubheadline:
        'We write, design, and build fast marketing sites for B2B service firms on fixed four-to-six-week timelines — led directly by senior strategists and makers.',
      primaryCtaLabel: 'Send Project Brief',
      secondaryCtaLabel: 'Explore Services',
      valuePillars: [
        {
          number: '01',
          title: 'Copy before pixels',
          description:
            'We clarify your offer, objections, and conversion flow in plain documents before designing a single screen, eliminating vague placeholder layouts.',
        },
        {
          number: '02',
          title: 'Senior team on every account',
          description:
            'The strategist and designer you meet on the scoping call are the exact people writing the copy and shipping the site.',
        },
        {
          number: '03',
          title: 'Fixed scope and clear dates',
          description:
            'Every project includes a defined page count, transparent flat fee, weekly milestone reviews, and clean handoff your team can edit.',
        },
      ],
      trustStatement: 'Fixed-scope sprints. Direct partner access. Zero junior handoffs.',
      aboutHeading: 'Built for firms that outgrew their starter site',
      aboutParagraph:
        'Most agency websites look polished while saying nothing concrete. Harborline Digital helps consulting, engineering, and regional B2B companies explain what they actually deliver so buyers arrive on discovery calls informed and ready to scope.',
    },
    services: {
      sectionHeading: 'Focused engagements without retainers',
      sectionIntro:
        'Every service ships with documented messaging, responsive design, and clear analytics so you know what drives qualified leads.',
      items: [
        {
          number: '01',
          name: 'Website Copy & Messaging',
          durationOrScope: '2 Weeks · Fixed Scope',
          headline: 'Clear positioning across homepage, services, and proof',
          description:
            'Includes stakeholder interviews, objection mapping, full wireframe-ready copy for up to six core pages, and structured tone guidelines your team can reuse across proposals.',
          benefitLine: 'Replaces generic jargon with crisp arguments buyers understand immediately.',
          ctaLabel: 'Scope Messaging',
        },
        {
          number: '02',
          name: 'Conversion Website Redesign',
          durationOrScope: '5–6 Weeks · End-to-End',
          headline: 'Messaging, UI design, and fast build shipped as one system',
          description:
            'We take your site from blank brief to launch-ready production on Webflow, Framer, or custom React. Includes mobile layout QA, lead form routing, and CMS training videos.',
          benefitLine: 'Launch in weeks with zero friction between copywriters and developers.',
          ctaLabel: 'Request Website Quote',
        },
        {
          number: '03',
          name: 'Campaign Landing Pages',
          durationOrScope: '10 Days · Per Sprint',
          headline: 'Dedicated pages engineered for paid search and outbound',
          description:
            'Sharp single-goal pages paired with clear headlines, adjacent proof blocks, and friction-free enquiry forms built specifically for the offer you are promoting.',
          benefitLine: 'Stops sending expensive ad clicks to unfocused generic homepages.',
          ctaLabel: 'Book Page Sprint',
        },
        {
          number: '04',
          name: 'Technical SEO & Tracking',
          durationOrScope: '2 Weeks · Audit & Setup',
          headline: 'Clean search fundamentals and accurate lead attribution',
          description:
            'Fixes heading hierarchy, metadata, page speed bottlenecks, and GA4 form-conversion tracking so marketing spend ties straight back to booked enquiries.',
          benefitLine: 'Know exactly which pages and channels produce real pipeline.',
          ctaLabel: 'Ask About Audit',
        },
      ],
    },
    cta: {
      sectionHeadline: 'Tell us what your site needs to accomplish',
      supportingCopy:
        'Share your current URL, timeline, and top business goal. A partner will reply within one business day with honest scope guidance and availability.',
      primaryButtonLabel: 'Send Project Brief',
      secondaryActionText: 'Prefer a quick conversation first? Ask for a 20-minute scoping link.',
      formPrompt: 'Start a project enquiry',
      reassuranceNote: 'No pitch deck marathon — expect a direct written response.',
      availabilityNote: 'Currently booking Q1 sprint slots',
      contactChannels: {
        phoneLabel: '(312) 555-0137',
        emailLabel: 'projects@harborlinedigital.example',
        addressLabel: '215 W Kinzie St, Chicago · Remote Worldwide',
      },
    },
    seo: {
      pageTitle: 'Harborline Digital | Conversion Copy & B2B Website Design',
      metaDescription:
        'Senior-led digital agency shipping conversion website redesigns, B2B copywriting, and landing pages on fixed 4-to-6-week timelines.',
      urlSlug: '/b2b-conversion-agency',
    },
    promptLogic: {
      systemPrompt: [
        'You are a senior conversion copywriter specializing in local business websites.',
        'Business category: Boutique Digital / Creative Agency.',
        'Voice directive: Crisp, commercial, concrete, and outcome-led. Lead with specifics and deliverables; cut filler adjectives.',
        'Guardrails: Ban SaaS hype ("supercharge", "unlock", "next-level"). Name exact turnaround windows and team structure.',
      ].join('\n'),
      structuredUserPrompt: [
        '### Client Brief',
        '- Business Name: Harborline Digital',
        '- Location: Chicago & Remote',
        '- Target Audience: Founders and marketing leads at B2B service firms',
        '- Core Offer: Senior-led web design, conversion copy, and landing pages on fixed 4-to-6-week timelines.',
        '- Primary CTA Goal: Qualified project enquiry with clear response SLA.',
      ].join('\n'),
      frameworkNotes: [
        {
          section: 'Homepage Hero',
          conversionGoal: 'Differentiate on clarity and senior execution',
          promptRuleApplied: 'Lead with tangible deliverable ("fixed four-to-six-week timelines") over vague agency slogans.',
        },
        {
          section: 'Services List',
          conversionGoal: 'Make agency engagements easy to buy and scope',
          promptRuleApplied: 'Show exact duration (10 days, 2 weeks, 5–6 weeks) and concrete handoff assets.',
        },
        {
          section: 'CTA Section',
          conversionGoal: 'Encourage qualified briefs instead of tire-kicking calls',
          promptRuleApplied: 'Ask for URL, timeline, and goal; promise one-business-day partner response.',
        },
        {
          section: 'Tone Calibration',
          conversionGoal: 'Sound like an experienced partner, not a template vendor',
          promptRuleApplied: 'Cut empty superlatives; emphasize tradeoffs like "copy before pixels."',
        },
      ],
      toneAdaptationRationale:
        'B2B buyers are skeptical of bloated retainers and vague creative promises. Direct phrasing around fixed scopes, senior accountability, and timelines signals maturity and immediately improves enquiry quality.',
    },
  },
];
