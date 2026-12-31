import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { BUSINESS_META, CTA_GOAL_LABELS, TONE_LABELS } from '../data/presets';
import { ConstraintImage } from './ConstraintImage';
import type { BusinessType, CtaGoal, ToneProfile, WebsiteCopySet } from '../types/copy';
import {
  buildGitHubReadmeMarkdown,
  slugifyFilename,
  triggerFileDownload,
} from '../utils/exportPack';

interface PromptLogicViewProps {
  copySet: WebsiteCopySet;
  onOpenExport: () => void;
}

const BUSINESS_TYPES: BusinessType[] = ['salon', 'cafe', 'clinic', 'agency'];
const CTA_GOALS: CtaGoal[] = ['booking', 'contact', 'enquiry'];
const TONE_KEYS: ToneProfile[] = ['warm-local', 'editorial-refined', 'clinical-trust', 'sharp-direct'];

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Role & Guardrails',
    detail: 'Locks the model into a conversion copywriter persona and bans filler clichés.',
  },
  {
    number: '02',
    title: 'Structured Brief',
    detail: 'Feeds business type, location, audience, core offer, services, and proof point.',
  },
  {
    number: '03',
    title: 'Tone Calibration',
    detail: 'Adapts cadence, vocabulary, and reassurance cues to match local buyer expectations.',
  },
  {
    number: '04',
    title: 'Strict Output Schema',
    detail: 'Returns structured JSON for Homepage, Services, CTA, and SEO ready for any builder.',
  },
];

export function PromptLogicView({ copySet, onOpenExport }: PromptLogicViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const readmeContent = buildGitHubReadmeMarkdown(copySet);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  const handleDownloadReadme = () => {
    triggerFileDownload(
      `${slugifyFilename(copySet.brief.businessName)}-README.md`,
      readmeContent,
      'text/markdown;charset=utf-8'
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
            Prompt Logic & Workflow
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Complete documentation of the prompts, conversion rules, and tone adaptations used to generate copy for{' '}
            <span className="font-medium text-slate-900">{copySet.brief.businessName}</span>.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadReadme}
            className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center gap-2 whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            <Download className="w-4 h-4" />
            <span>Download README.md</span>
          </button>
          <button
            type="button"
            onClick={onOpenExport}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            All Formats
          </button>
        </div>
      </div>

      {/* 4-Step Framework Strip */}
      <section aria-labelledby="framework-heading">
        <h2 id="framework-heading" className="font-display text-lg font-semibold text-slate-900 mb-4">
          Four-Layer Prompt Architecture
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-slate-200 py-6">
          {WORKFLOW_STEPS.map((step) => (
            <div key={step.number} className="space-y-1.5">
              <div className="font-mono text-xs text-slate-400 tabular-nums">
                {step.number}.
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Prompts Side by Side */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-900">System Instruction</h2>
            <button
              type="button"
              onClick={() => handleCopy('system', copySet.promptLogic.systemPrompt)}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              {copiedId === 'system' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-5 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap overflow-x-auto flex-1">
            {copySet.promptLogic.systemPrompt}
          </pre>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-900">Structured User Prompt</h2>
            <button
              type="button"
              onClick={() => handleCopy('user', copySet.promptLogic.structuredUserPrompt)}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              {copiedId === 'user' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-5 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap overflow-x-auto flex-1">
            {copySet.promptLogic.structuredUserPrompt}
          </pre>
        </div>
      </section>

      {/* Conversion Rules Table */}
      <section className="space-y-4">
        <div className="max-w-3xl">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Conversion Rationale
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {copySet.promptLogic.toneAdaptationRationale}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-5 w-44">Section</th>
                <th className="py-3 px-5 w-72">Conversion Goal</th>
                <th className="py-3 px-5">Prompt Rule Applied</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {copySet.promptLogic.frameworkNotes.map((note, idx) => (
                <tr key={`${note.section}-${idx}`} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-5 font-medium text-slate-900 align-top">
                    {note.section}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 align-top">
                    {note.conversionGoal}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 align-top">
                    {note.promptRuleApplied}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tone Adaptation Matrix across all 4 local businesses */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Local Business Tone Matrix
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            How the same prompt template shifts vocabulary, trust signals, and CTA wording across business types.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-5 w-36">Business Type</th>
                <th className="py-3 px-5 w-44">Tone Signature</th>
                <th className="py-3 px-5">Vocabulary Focus</th>
                <th className="py-3 px-5">Primary Trust Cue</th>
                <th className="py-3 px-5 w-52">CTA Pattern</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {BUSINESS_TYPES.map((type) => {
                const row = BUSINESS_META[type];
                const isActive = copySet.brief.businessType === type;
                return (
                  <tr
                    key={type}
                    className={isActive ? 'bg-blue-50/50' : 'hover:bg-slate-50/60'}
                  >
                    <td className="py-3.5 px-5 font-medium text-slate-900 align-top whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-14 aspect-[16/10] rounded overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                          <ConstraintImage
                            src={row.heroImage}
                            alt={row.heroAlt}
                            fallbackLabel={row.shortLabel}
                          />
                        </div>
                        <span>{row.shortLabel}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 align-top">
                      {row.toneSignature}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 align-top">
                      {row.vocabFocus}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 align-top">
                      {row.trustCue}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 font-mono text-xs align-top">
                      {row.ctaPattern}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tone & CTA Goal Visual Constraints */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Tone & CTA Constraint Gallery
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Visual mood anchors paired with every voice directive and conversion goal available in Studio.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Tone Profiles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TONE_KEYS.map((key) => {
                const tone = TONE_LABELS[key];
                const active = copySet.brief.toneProfile === key;
                return (
                  <div
                    key={key}
                    className={`bg-white border rounded-lg overflow-hidden ${
                      active ? 'border-blue-800' : 'border-slate-200'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full bg-slate-100">
                      <ConstraintImage
                        src={tone.image}
                        alt={tone.imageAlt}
                        fallbackLabel={tone.label}
                      />
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="text-sm font-semibold text-slate-900">{tone.label}</div>
                      <p className="text-xs leading-relaxed text-slate-600">{tone.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">CTA Conversion Goals</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CTA_GOALS.map((goal) => {
                const cta = CTA_GOAL_LABELS[goal];
                const active = copySet.brief.ctaGoal === goal;
                return (
                  <div
                    key={goal}
                    className={`bg-white border rounded-lg overflow-hidden ${
                      active ? 'border-blue-800' : 'border-slate-200'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full bg-slate-100">
                      <ConstraintImage
                        src={cta.image}
                        alt={cta.imageAlt}
                        fallbackLabel={cta.label}
                      />
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="text-sm font-semibold text-slate-900">{cta.label}</div>
                      <p className="text-xs leading-relaxed text-slate-600">{cta.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Deliverable README Preview */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-slate-900">
            GitHub Repository README.md Preview
          </h2>
          <button
            type="button"
            onClick={() => handleCopy('readme', readmeContent)}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {copiedId === 'readme' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy README</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-5 font-mono text-xs leading-relaxed text-slate-700 whitespace-pre-wrap overflow-x-auto max-h-[420px]">
          {readmeContent}
        </pre>
      </section>
    </div>
  );
}
