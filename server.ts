import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-helium';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface IncomingBrief {
  businessName: string;
  businessType: 'salon' | 'cafe' | 'clinic' | 'agency';
  location: string;
  targetAudience: string;
  coreOffer: string;
  servicesInput: string;
  toneProfile: 'warm-local' | 'editorial-refined' | 'clinical-trust' | 'sharp-direct';
  ctaGoal: 'booking' | 'contact' | 'enquiry';
  proofPoint?: string;
}

const BUSINESS_LABELS: Record<IncomingBrief['businessType'], string> = {
  salon: 'Hair & Beauty Salon',
  cafe: 'Independent Neighborhood Cafe',
  clinic: 'Local Dental / Health Clinic',
  agency: 'Boutique Digital / Creative Agency',
};

const TONE_GUIDES: Record<IncomingBrief['toneProfile'], string> = {
  'warm-local':
    'Warm, welcoming, neighborly, and grounded. Short sentences, sensory local detail, zero stiffness or corporate jargon.',
  'editorial-refined':
    'Calm, assured, minimal, and understated. Precise craft vocabulary, clean cadence, confident restraint without hype.',
  'clinical-trust':
    'Clear, reassuring, calm, and transparent. Plain-English explanations, zero fear-mongering, emphasis on gentle process and clarity.',
  'sharp-direct':
    'Crisp, commercial, concrete, and outcome-led. Lead with specifics and deliverables; cut filler adjectives and vague promises.',
};

const CTA_GOAL_GUIDES: Record<IncomingBrief['ctaGoal'], string> = {
  booking: 'Direct appointment or table booking (e.g., "Book Appointment", "Reserve a Table", "Schedule First Visit").',
  contact: 'Simple low-friction contact (e.g., "Call the Desk", "Get Directions & Hours", "Send a Quick Note").',
  enquiry: 'Project or service enquiry with clear next step (e.g., "Request a Quote", "Send Project Brief", "Ask About Availability").',
};

function sanitizeText(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function validateBrief(raw: unknown): IncomingBrief | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const businessType = obj.businessType;
  const toneProfile = obj.toneProfile;
  const ctaGoal = obj.ctaGoal;

  if (
    !['salon', 'cafe', 'clinic', 'agency'].includes(String(businessType)) ||
    !['warm-local', 'editorial-refined', 'clinical-trust', 'sharp-direct'].includes(String(toneProfile)) ||
    !['booking', 'contact', 'enquiry'].includes(String(ctaGoal))
  ) {
    return null;
  }

  const businessName = sanitizeText(obj.businessName, 120);
  const location = sanitizeText(obj.location, 120);
  const targetAudience = sanitizeText(obj.targetAudience, 300);
  const coreOffer = sanitizeText(obj.coreOffer, 400);
  const servicesInput = sanitizeText(obj.servicesInput, 600);
  const proofPoint = sanitizeText(obj.proofPoint, 250);

  if (!businessName || !coreOffer) return null;

  return {
    businessName,
    businessType: businessType as IncomingBrief['businessType'],
    location: location || 'local neighborhood',
    targetAudience: targetAudience || 'local customers looking for dependable quality',
    coreOffer,
    servicesInput: servicesInput || 'Core services tailored to this business type',
    toneProfile: toneProfile as IncomingBrief['toneProfile'],
    ctaGoal: ctaGoal as IncomingBrief['ctaGoal'],
    proofPoint,
  };
}

function buildSystemPrompt(brief: IncomingBrief): string {
  return [
    'You are a senior conversion copywriter specializing in local business websites.',
    `Business category: ${BUSINESS_LABELS[brief.businessType]}.`,
    `Voice directive: ${TONE_GUIDES[brief.toneProfile]}`,
    'Hard writing guardrails:',
    '- Write simple, persuasive, website-ready copy that sounds like a real human business owner.',
    '- NEVER use cliché SaaS filler words: "elevate", "unlock", "empower", "supercharge", "seamless", "game-changer", "bespoke", "delve", "unleash", "next-level", "transformative".',
    '- NEVER use fake statistics or invented review quotes not grounded in the client proof point.',
    '- Keep hero headlines concise (5-10 words), clear on what the business does and who it serves.',
    '- Action button labels must name the exact outcome in 2-4 words (no vague "Learn More" or "Submit").',
    '- Return strictly valid JSON matching the requested schema.',
  ].join('\n');
}

function buildStructuredUserPrompt(brief: IncomingBrief): string {
  return [
    '### Client Brief',
    `- Business Name: ${brief.businessName}`,
    `- Business Type: ${BUSINESS_LABELS[brief.businessType]}`,
    `- Location: ${brief.location}`,
    `- Target Audience: ${brief.targetAudience}`,
    `- Core Offer / Value Proposition: ${brief.coreOffer}`,
    `- Services to Cover: ${brief.servicesInput}`,
    `- Primary CTA Goal: ${CTA_GOAL_GUIDES[brief.ctaGoal]}`,
    `- Client Proof Point: ${brief.proofPoint || 'None provided — emphasize clear process, hospitality, and transparent expectations instead of numbers.'}`,
    '',
    '### Required Deliverable Sections',
    '1. Homepage: Clear value proposition headline, supportive subheadline, primary & secondary CTAs, 3 concrete value pillars (numbered "01", "02", "03"), brief trust statement, and concise about block.',
    '2. Services: Section heading, intro sentence, and 4 tailored service descriptions (numbered "01"-"04") using the exact services requested or realistic additions for this business type. Each item needs a scope/duration note, short headline, plain-English 2-sentence description, concrete benefit line, and specific CTA label.',
    '3. CTA Section: Conversion-focused closing headline, supporting copy removing hesitation, primary action button, secondary action text, form heading prompt, reassurance note, realistic availability line, and placeholder contact channel labels (phone, email, address).',
    '4. SEO Meta: Concise pageTitle (max 60 chars), metaDescription (130-155 chars), and clean urlSlug.',
    '5. Prompt Logic Documentation: Include 4 frameworkNotes explaining the conversion goal and prompt rule applied for Homepage, Services, CTA, and Tone, plus a crisp toneAdaptationRationale explaining why this voice fits the client.',
  ].join('\n');
}

const COPY_SET_SCHEMA = {
  type: 'object',
  properties: {
    homepage: {
      type: 'object',
      properties: {
        heroKicker: { type: 'string' },
        heroHeadline: { type: 'string' },
        heroSubheadline: { type: 'string' },
        primaryCtaLabel: { type: 'string' },
        secondaryCtaLabel: { type: 'string' },
        valuePillars: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              number: { type: 'string' },
              title: { type: 'string' },
              description: { type: 'string' },
            },
            required: ['number', 'title', 'description'],
          },
        },
        trustStatement: { type: 'string' },
        aboutHeading: { type: 'string' },
        aboutParagraph: { type: 'string' },
      },
      required: [
        'heroKicker',
        'heroHeadline',
        'heroSubheadline',
        'primaryCtaLabel',
        'secondaryCtaLabel',
        'valuePillars',
        'trustStatement',
        'aboutHeading',
        'aboutParagraph',
      ],
    },
    services: {
      type: 'object',
      properties: {
        sectionHeading: { type: 'string' },
        sectionIntro: { type: 'string' },
        items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              number: { type: 'string' },
              name: { type: 'string' },
              durationOrScope: { type: 'string' },
              headline: { type: 'string' },
              description: { type: 'string' },
              benefitLine: { type: 'string' },
              ctaLabel: { type: 'string' },
            },
            required: [
              'number',
              'name',
              'durationOrScope',
              'headline',
              'description',
              'benefitLine',
              'ctaLabel',
            ],
          },
        },
      },
      required: ['sectionHeading', 'sectionIntro', 'items'],
    },
    cta: {
      type: 'object',
      properties: {
        sectionHeadline: { type: 'string' },
        supportingCopy: { type: 'string' },
        primaryButtonLabel: { type: 'string' },
        secondaryActionText: { type: 'string' },
        formPrompt: { type: 'string' },
        reassuranceNote: { type: 'string' },
        availabilityNote: { type: 'string' },
        contactChannels: {
          type: 'object',
          properties: {
            phoneLabel: { type: 'string' },
            emailLabel: { type: 'string' },
            addressLabel: { type: 'string' },
          },
          required: ['phoneLabel', 'emailLabel', 'addressLabel'],
        },
      },
      required: [
        'sectionHeadline',
        'supportingCopy',
        'primaryButtonLabel',
        'secondaryActionText',
        'formPrompt',
        'reassuranceNote',
        'availabilityNote',
        'contactChannels',
      ],
    },
    seo: {
      type: 'object',
      properties: {
        pageTitle: { type: 'string' },
        metaDescription: { type: 'string' },
        urlSlug: { type: 'string' },
      },
      required: ['pageTitle', 'metaDescription', 'urlSlug'],
    },
    promptLogic: {
      type: 'object',
      properties: {
        frameworkNotes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              section: { type: 'string' },
              conversionGoal: { type: 'string' },
              promptRuleApplied: { type: 'string' },
            },
            required: ['section', 'conversionGoal', 'promptRuleApplied'],
          },
        },
        toneAdaptationRationale: { type: 'string' },
      },
      required: ['frameworkNotes', 'toneAdaptationRationale'],
    },
  },
  required: ['homepage', 'services', 'cta', 'seo', 'promptLogic'],
};

const SECTION_SCHEMAS: Record<string, object> = {
  homepage: COPY_SET_SCHEMA.properties.homepage,
  services: COPY_SET_SCHEMA.properties.services,
  cta: COPY_SET_SCHEMA.properties.cta,
  seo: COPY_SET_SCHEMA.properties.seo,
};

function mapApiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; message?: string; code?: number };
  const rawMessage = typeof errObj?.message === 'string' ? errObj.message : 'Generation request failed.';
  const status = typeof errObj?.status === 'number' ? errObj.status : 500;

  if (status === 403 || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Please check your GEMINI_API_KEY in Settings > Secrets and try again.',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'API quota reached. Please wait a moment and try again, or check your key in Settings > Secrets.',
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: rawMessage,
  };
}

function parseJsonResponse(text: string | undefined): unknown {
  if (!text) throw new Error('The model returned an empty response.');
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '');
  return JSON.parse(cleaned);
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.post('/api/generate-copy', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
      });
      return;
    }

    const brief = validateBrief(req.body?.brief);
    if (!brief) {
      res.status(400).json({
        error: 'Please provide a valid business name, business type, tone, CTA goal, and core offer.',
      });
      return;
    }

    const systemPrompt = buildSystemPrompt(brief);
    const structuredUserPrompt = buildStructuredUserPrompt(brief);

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemPrompt,
      input: structuredUserPrompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: COPY_SET_SCHEMA,
      },
    });

    const parsed = parseJsonResponse(interaction.output_text) as Record<string, unknown>;
    const promptLogicObj = (parsed.promptLogic ?? {}) as Record<string, unknown>;

    res.json({
      homepage: parsed.homepage,
      services: parsed.services,
      cta: parsed.cta,
      seo: parsed.seo,
      promptLogic: {
        systemPrompt,
        structuredUserPrompt,
        frameworkNotes: Array.isArray(promptLogicObj.frameworkNotes) ? promptLogicObj.frameworkNotes : [],
        toneAdaptationRationale:
          typeof promptLogicObj.toneAdaptationRationale === 'string'
            ? promptLogicObj.toneAdaptationRationale
            : '',
      },
    });
  } catch (error) {
    console.error('Error in /api/generate-copy:', error);
    const mapped = mapApiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/refine-section', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
      });
      return;
    }

    const brief = validateBrief(req.body?.brief);
    const section = req.body?.section;
    const currentSection = req.body?.currentSection;
    const instruction = sanitizeText(req.body?.instruction, 300);

    if (!brief || !['homepage', 'services', 'cta', 'seo'].includes(String(section)) || !currentSection || !instruction) {
      res.status(400).json({
        error: 'Invalid refinement request. Include a brief, section name, current copy, and instruction.',
      });
      return;
    }

    const systemPrompt = buildSystemPrompt(brief);
    const prompt = [
      `You are revising ONLY the "${section}" section of an existing website copy set for ${brief.businessName} (${BUSINESS_LABELS[brief.businessType]} in ${brief.location}).`,
      `Revision instruction: ${instruction}`,
      'Current section JSON:',
      JSON.stringify(currentSection, null, 2),
      'Keep the same JSON structure and number of items, while clearly applying the revision instruction and keeping every word website-ready.',
    ].join('\n\n');

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemPrompt,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: SECTION_SCHEMAS[String(section)],
      },
    });

    const parsed = parseJsonResponse(interaction.output_text);
    res.json({ section, data: parsed });
  } catch (error) {
    console.error('Error in /api/refine-section:', error);
    const mapped = mapApiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CopyLedger server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
