import { useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Copy,
  Eye,
  Loader2,
  RefreshCw,
  Wand2,
} from 'lucide-react';
import { BUSINESS_META, CTA_GOAL_LABELS, TONE_LABELS } from '../data/presets';
import { ConstraintImage } from './ConstraintImage';
import type {
  BusinessType,
  ClientBrief,
  CopySectionKey,
  CtaGoal,
  ToneProfile,
  WebsiteCopySet,
} from '../types/copy';
import { buildSectionMarkdown, countCopyWords } from '../utils/exportPack';

interface StudioViewProps {
  copySet: WebsiteCopySet;
  isGenerating: boolean;
  isRefining: boolean;
  errorMessage: string | null;
  saveFeedback: boolean;
  onUpdateBrief: (patch: Partial<ClientBrief>) => void;
  onSwitchBusinessType: (type: BusinessType) => void;
  onLoadPresetForType: (type: BusinessType) => void;
  onUpdateCopySet: (updater: (prev: WebsiteCopySet) => WebsiteCopySet) => void;
  onGenerateFull: () => void;
  onRefineSection: (section: CopySectionKey, instruction: string) => void;
  onSaveToLibrary: () => void;
  onGoToPreview: () => void;
  onDismissError: () => void;
}

const BUSINESS_TYPES: BusinessType[] = ['salon', 'cafe', 'clinic', 'agency'];
const CTA_GOALS: CtaGoal[] = ['booking', 'contact', 'enquiry'];
const SECTION_TABS: { id: CopySectionKey; label: string }[] = [
  { id: 'homepage', label: 'Homepage' },
  { id: 'services', label: 'Services' },
  { id: 'cta', label: 'CTA & Contact' },
  { id: 'seo', label: 'SEO Meta' },
];

const QUICK_REFINEMENTS: { label: string; instruction: string }[] = [
  { label: 'Tighter & shorter', instruction: 'Trim wordiness by 25% while keeping every concrete detail and benefit sharp.' },
  { label: 'Warmer voice', instruction: 'Make the phrasing warmer, more conversational, and welcoming for local neighbors.' },
  { label: 'Sharper conversion', instruction: 'Strengthen value clarity, objection handling, and action urgency without hype or clichés.' },
];

export function StudioView({
  copySet,
  isGenerating,
  isRefining,
  errorMessage,
  saveFeedback,
  onUpdateBrief,
  onSwitchBusinessType,
  onLoadPresetForType,
  onUpdateCopySet,
  onGenerateFull,
  onRefineSection,
  onSaveToLibrary,
  onGoToPreview,
  onDismissError,
}: StudioViewProps) {
  const [activeSection, setActiveSection] = useState<CopySectionKey>('homepage');
  const [customInstruction, setCustomInstruction] = useState('');
  const [copiedSection, setCopiedSection] = useState(false);

  const wordCount = countCopyWords(copySet);
  const businessMeta = BUSINESS_META[copySet.brief.businessType];
  const toneMeta = TONE_LABELS[copySet.brief.toneProfile];
  const ctaMeta = CTA_GOAL_LABELS[copySet.brief.ctaGoal];

  const handleCopySection = async () => {
    try {
      await navigator.clipboard.writeText(buildSectionMarkdown(copySet, activeSection));
      setCopiedSection(true);
      window.setTimeout(() => setCopiedSection(false), 1800);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  const handleCustomRefine = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInstruction.trim();
    if (!trimmed) return;
    onRefineSection(activeSection, trimmed);
    setCustomInstruction('');
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Column: Structured Client Brief */}
        <aside className="w-full lg:w-[400px] shrink-0 bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Client Brief
            </h2>
            <button
              type="button"
              onClick={() => onLoadPresetForType(copySet.brief.businessType)}
              className="text-xs font-medium text-blue-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Load {businessMeta.shortLabel} sample
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onGenerateFull();
            }}
            className="space-y-4"
          >
            {/* Business type visual selector */}
            <div>
              <span className="block text-xs font-medium text-slate-600 mb-2">
                Local Business Type
              </span>
              <div
                className="grid grid-cols-2 gap-2"
                role="tablist"
                aria-label="Business type"
              >
                {BUSINESS_TYPES.map((type) => {
                  const selected = copySet.brief.businessType === type;
                  const meta = BUSINESS_META[type];
                  return (
                    <button
                      key={type}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => onSwitchBusinessType(type)}
                      className={`group rounded-md overflow-hidden border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-blue-800 ring-1 ring-blue-800 bg-blue-50/40'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                        <ConstraintImage
                          src={meta.heroImage}
                          alt={meta.heroAlt}
                          fallbackLabel={meta.shortLabel}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="px-2.5 py-1.5 flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-medium whitespace-nowrap ${
                            selected ? 'text-blue-900' : 'text-slate-700'
                          }`}
                        >
                          {meta.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <label className="block">
                <span className="block text-xs font-medium text-slate-600 mb-1.5">
                  Business Name
                </span>
                <input
                  type="text"
                  required
                  value={copySet.brief.businessName}
                  onChange={(e) => onUpdateBrief({ businessName: e.target.value })}
                  placeholder="e.g. Linden & Shear"
                  className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-slate-600 mb-1.5">
                  Neighborhood / City
                </span>
                <input
                  type="text"
                  value={copySet.brief.location}
                  onChange={(e) => onUpdateBrief({ location: e.target.value })}
                  placeholder="e.g. Southbank, Portland"
                  className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs font-medium text-slate-600 mb-1.5">
                Target Customers
              </span>
              <input
                type="text"
                value={copySet.brief.targetAudience}
                onChange={(e) => onUpdateBrief({ targetAudience: e.target.value })}
                placeholder="Who should immediately recognize themselves?"
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-slate-600 mb-1.5">
                Core Offer & Differentiator
              </span>
              <textarea
                rows={3}
                required
                value={copySet.brief.coreOffer}
                onChange={(e) => onUpdateBrief({ coreOffer: e.target.value })}
                placeholder="What makes customers choose you over the shop down the street?"
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none resize-y"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-slate-600 mb-1.5">
                Services to Feature
              </span>
              <textarea
                rows={2}
                value={copySet.brief.servicesInput}
                onChange={(e) => onUpdateBrief({ servicesInput: e.target.value })}
                placeholder="Comma-separated list of 3–4 core services"
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none resize-y"
              />
            </label>

            <div>
              <label className="block">
                <span className="block text-xs font-medium text-slate-600 mb-1.5">
                  Tone of Voice
                </span>
                <select
                  value={copySet.brief.toneProfile}
                  onChange={(e) =>
                    onUpdateBrief({ toneProfile: e.target.value as ToneProfile })
                  }
                  className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none"
                >
                  {(Object.keys(TONE_LABELS) as ToneProfile[]).map((key) => (
                    <option key={key} value={key}>
                      {TONE_LABELS[key].label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="mt-2 flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-md">
                <div className="w-16 aspect-[4/3] rounded overflow-hidden shrink-0 bg-slate-200">
                  <ConstraintImage
                    src={toneMeta.image}
                    alt={toneMeta.imageAlt}
                    fallbackLabel={toneMeta.label}
                  />
                </div>
                <p className="text-xs leading-snug text-slate-600">
                  {toneMeta.description}
                </p>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-600 mb-2">
                Primary CTA Goal
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CTA_GOALS.map((goal) => {
                  const selected = copySet.brief.ctaGoal === goal;
                  const meta = CTA_GOAL_LABELS[goal];
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => onUpdateBrief({ ctaGoal: goal })}
                      className={`group rounded-md overflow-hidden border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-blue-800 ring-1 ring-blue-800 bg-blue-50/40'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                        <ConstraintImage
                          src={meta.image}
                          alt={meta.imageAlt}
                          fallbackLabel={meta.label}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="px-2 py-1.5 text-center">
                        <span
                          className={`text-xs font-medium whitespace-nowrap ${
                            selected ? 'text-blue-900' : 'text-slate-700'
                          }`}
                        >
                          {meta.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block">
              <span className="block text-xs font-medium text-slate-600 mb-1.5">
                Proof Point <span className="text-slate-400 font-normal">(optional)</span>
              </span>
              <input
                type="text"
                value={copySet.brief.proofPoint}
                onChange={(e) => onUpdateBrief({ proofPoint: e.target.value })}
                placeholder="e.g. Zero double-booking since 2019"
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 focus:ring-1 focus:ring-blue-800 outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full mt-2 py-2.5 px-4 bg-blue-800 hover:bg-blue-900 disabled:bg-blue-800/60 text-white text-sm font-medium rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating copy set...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>Generate Copy Set</span>
                </>
              )}
            </button>
          </form>
        </aside>

        {/* Right Column: Structured Copy Output & Inline Editor */}
        <section className="flex-1 min-w-0 w-full bg-white border border-slate-200 rounded-lg overflow-hidden">
          {/* Output Header */}
          <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900 truncate">
                {copySet.brief.businessName || 'Untitled Business'}
              </h1>
              <p className="mt-1 text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{businessMeta.label}</span>
                <span aria-hidden="true">·</span>
                <span>{toneMeta.label}</span>
                <span aria-hidden="true">·</span>
                <span>{ctaMeta.label} CTA</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-mono">{wordCount} words</span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onSaveToLibrary}
                className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer min-h-[40px]"
              >
                {saveFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-4 h-4" />
                    <span>Save</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onGoToPreview}
                className="px-3.5 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer min-h-[40px]"
              >
                <Eye className="w-4 h-4" />
                <span>Preview Site</span>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mx-6 mt-5 p-4 bg-red-50 border border-red-200 rounded-md flex items-start justify-between gap-4 text-sm text-red-900"
            >
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={onDismissError}
                className="text-xs font-medium text-red-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Section Tabs */}
          <div className="px-6 pt-4 border-b border-slate-200 flex items-center justify-between gap-4 overflow-x-auto">
            <div className="flex items-center gap-6" role="tablist" aria-label="Copy sections">
              {SECTION_TABS.map((tab) => {
                const isActive = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSection(tab.id)}
                    className={`relative pb-3 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-800"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopySection}
              className="pb-3 text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedSection ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
          </div>

          {/* Editor Canvas */}
          <div className="p-6">
            {isGenerating ? (
              <div className="space-y-6 animate-pulse" aria-live="polite" aria-busy="true">
                <div className="space-y-2">
                  <div className="h-3 w-24 bg-slate-200 rounded" />
                  <div className="h-9 w-3/4 bg-slate-200 rounded" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-28 bg-slate-200 rounded" />
                  <div className="h-16 w-full bg-slate-100 rounded" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
                  {[1, 2, 3].map((idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="h-4 w-32 bg-slate-200 rounded" />
                      <div className="h-14 w-full bg-slate-100 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className={isRefining ? 'opacity-60 pointer-events-none transition-opacity' : ''}>
                {/* Contextual visual reference for the active copy section */}
                {activeSection !== 'seo' && (
                  <div className="mb-6 rounded-md overflow-hidden border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-stretch">
                    <div className="sm:w-44 aspect-[16/9] sm:aspect-auto shrink-0 bg-slate-100">
                      <ConstraintImage
                        src={
                          activeSection === 'homepage'
                            ? businessMeta.heroImage
                            : activeSection === 'services'
                              ? businessMeta.serviceImage
                              : ctaMeta.image
                        }
                        alt={
                          activeSection === 'homepage'
                            ? businessMeta.heroAlt
                            : activeSection === 'services'
                              ? businessMeta.serviceAlt
                              : ctaMeta.imageAlt
                        }
                      />
                    </div>
                    <div className="p-3.5 flex flex-col justify-center gap-0.5 text-xs">
                      <span className="font-semibold text-slate-900">
                        {activeSection === 'homepage'
                          ? `${businessMeta.shortLabel} Homepage Reference`
                          : activeSection === 'services'
                            ? `${businessMeta.shortLabel} Services & Craft Reference`
                            : `${ctaMeta.label} CTA Goal Reference`}
                      </span>
                      <span className="text-slate-600 leading-relaxed">
                        {activeSection === 'homepage'
                          ? `Tone: ${toneMeta.label} · ${businessMeta.toneSignature}`
                          : activeSection === 'services'
                            ? `Vocabulary focus: ${businessMeta.vocabFocus}`
                            : ctaMeta.description}
                      </span>
                    </div>
                  </div>
                )}

                {activeSection === 'homepage' && (
                  <div className="divide-y divide-slate-200">
                    <div className="pb-6 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="block text-xs font-medium text-slate-500 mb-1.5">
                            Hero Kicker (Location & Availability)
                          </span>
                          <input
                            type="text"
                            value={copySet.homepage.heroKicker}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => ({
                                ...prev,
                                homepage: { ...prev.homepage, heroKicker: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                          />
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <label className="block">
                            <span className="block text-xs font-medium text-slate-500 mb-1.5">
                              Primary Button
                            </span>
                            <input
                              type="text"
                              value={copySet.homepage.primaryCtaLabel}
                              onChange={(e) =>
                                onUpdateCopySet((prev) => ({
                                  ...prev,
                                  homepage: { ...prev.homepage, primaryCtaLabel: e.target.value },
                                }))
                              }
                              className="w-full px-3 py-2 text-sm font-medium text-blue-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                            />
                          </label>
                          <label className="block">
                            <span className="block text-xs font-medium text-slate-500 mb-1.5">
                              Secondary Link
                            </span>
                            <input
                              type="text"
                              value={copySet.homepage.secondaryCtaLabel}
                              onChange={(e) =>
                                onUpdateCopySet((prev) => ({
                                  ...prev,
                                  homepage: { ...prev.homepage, secondaryCtaLabel: e.target.value },
                                }))
                              }
                              className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                            />
                          </label>
                        </div>
                      </div>

                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Hero Headline (Clear Value Proposition)
                        </span>
                        <input
                          type="text"
                          value={copySet.homepage.heroHeadline}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              homepage: { ...prev.homepage, heroHeadline: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2.5 font-display text-2xl font-semibold tracking-tight text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Hero Subheadline
                        </span>
                        <textarea
                          rows={2}
                          value={copySet.homepage.heroSubheadline}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              homepage: { ...prev.homepage, heroSubheadline: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-[15px] leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                        />
                      </label>
                    </div>

                    <div className="py-6">
                      <h3 className="text-sm font-semibold text-slate-900 mb-4">
                        Value Pillars
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {copySet.homepage.valuePillars.map((pillar, index) => (
                          <div key={pillar.number} className="space-y-2">
                            <div className="font-mono text-xs text-slate-400 tabular-nums">
                              {pillar.number}.
                            </div>
                            <input
                              type="text"
                              value={pillar.title}
                              onChange={(e) =>
                                onUpdateCopySet((prev) => {
                                  const next = [...prev.homepage.valuePillars];
                                  next[index] = { ...next[index], title: e.target.value };
                                  return {
                                    ...prev,
                                    homepage: { ...prev.homepage, valuePillars: next },
                                  };
                                })
                              }
                              className="w-full px-2.5 py-1.5 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                            />
                            <textarea
                              rows={3}
                              value={pillar.description}
                              onChange={(e) =>
                                onUpdateCopySet((prev) => {
                                  const next = [...prev.homepage.valuePillars];
                                  next[index] = { ...next[index], description: e.target.value };
                                  return {
                                    ...prev,
                                    homepage: { ...prev.homepage, valuePillars: next },
                                  };
                                })
                              }
                              className="w-full px-2.5 py-1.5 text-sm leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 space-y-4">
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Trust Statement
                        </span>
                        <input
                          type="text"
                          value={copySet.homepage.trustStatement}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              homepage: { ...prev.homepage, trustStatement: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <label className="block md:col-span-1">
                          <span className="block text-xs font-medium text-slate-500 mb-1.5">
                            About Heading
                          </span>
                          <input
                            type="text"
                            value={copySet.homepage.aboutHeading}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => ({
                                ...prev,
                                homepage: { ...prev.homepage, aboutHeading: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                          />
                        </label>
                        <label className="block md:col-span-2">
                          <span className="block text-xs font-medium text-slate-500 mb-1.5">
                            About Copy
                          </span>
                          <textarea
                            rows={3}
                            value={copySet.homepage.aboutParagraph}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => ({
                                ...prev,
                                homepage: { ...prev.homepage, aboutParagraph: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === 'services' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-5 border-b border-slate-200">
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Services Section Heading
                        </span>
                        <input
                          type="text"
                          value={copySet.services.sectionHeading}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              services: { ...prev.services, sectionHeading: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 font-display text-lg font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Intro Line
                        </span>
                        <textarea
                          rows={2}
                          value={copySet.services.sectionIntro}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              services: { ...prev.services, sectionIntro: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                        />
                      </label>
                    </div>

                    <div className="divide-y divide-slate-200">
                      {copySet.services.items.map((item, idx) => (
                        <div key={item.number} className="py-5 first:pt-0 last:pb-0 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                            <div className="sm:col-span-6">
                              <span className="block text-xs font-medium text-slate-500 mb-1">
                                {item.number}. Service Name
                              </span>
                              <input
                                type="text"
                                value={item.name}
                                onChange={(e) =>
                                  onUpdateCopySet((prev) => {
                                    const items = [...prev.services.items];
                                    items[idx] = { ...items[idx], name: e.target.value };
                                    return { ...prev, services: { ...prev.services, items } };
                                  })
                                }
                                className="w-full px-3 py-1.5 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                              />
                            </div>
                            <div className="sm:col-span-3">
                              <span className="block text-xs font-medium text-slate-500 mb-1">
                                Scope / Rate
                              </span>
                              <input
                                type="text"
                                value={item.durationOrScope}
                                onChange={(e) =>
                                  onUpdateCopySet((prev) => {
                                    const items = [...prev.services.items];
                                    items[idx] = { ...items[idx], durationOrScope: e.target.value };
                                    return { ...prev, services: { ...prev.services, items } };
                                  })
                                }
                                className="w-full px-3 py-1.5 text-xs font-mono text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                              />
                            </div>
                            <div className="sm:col-span-3">
                              <span className="block text-xs font-medium text-slate-500 mb-1">
                                Button Label
                              </span>
                              <input
                                type="text"
                                value={item.ctaLabel}
                                onChange={(e) =>
                                  onUpdateCopySet((prev) => {
                                    const items = [...prev.services.items];
                                    items[idx] = { ...items[idx], ctaLabel: e.target.value };
                                    return { ...prev, services: { ...prev.services, items } };
                                  })
                                }
                                className="w-full px-3 py-1.5 text-xs font-medium text-blue-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                              />
                            </div>
                          </div>

                          <input
                            type="text"
                            aria-label={`${item.name} headline`}
                            value={item.headline}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => {
                                const items = [...prev.services.items];
                                items[idx] = { ...items[idx], headline: e.target.value };
                                return { ...prev, services: { ...prev.services, items } };
                              })
                            }
                            className="w-full px-3 py-1.5 text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                          />

                          <textarea
                            rows={2}
                            aria-label={`${item.name} description`}
                            value={item.description}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => {
                                const items = [...prev.services.items];
                                items[idx] = { ...items[idx], description: e.target.value };
                                return { ...prev, services: { ...prev.services, items } };
                              })
                            }
                            className="w-full px-3 py-1.5 text-sm leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                          />

                          <label className="block">
                            <span className="block text-xs text-slate-500 mb-1">
                              Key Outcome Line
                            </span>
                            <input
                              type="text"
                              value={item.benefitLine}
                              onChange={(e) =>
                                onUpdateCopySet((prev) => {
                                  const items = [...prev.services.items];
                                  items[idx] = { ...items[idx], benefitLine: e.target.value };
                                  return { ...prev, services: { ...prev.services, items } };
                                })
                              }
                              className="w-full px-3 py-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSection === 'cta' && (
                  <div className="space-y-5">
                    <label className="block">
                      <span className="block text-xs font-medium text-slate-500 mb-1.5">
                        Closing CTA Headline
                      </span>
                      <input
                        type="text"
                        value={copySet.cta.sectionHeadline}
                        onChange={(e) =>
                          onUpdateCopySet((prev) => ({
                            ...prev,
                            cta: { ...prev.cta, sectionHeadline: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2.5 font-display text-xl font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-slate-500 mb-1.5">
                        Supporting Persuasion Copy
                      </span>
                      <textarea
                        rows={3}
                        value={copySet.cta.supportingCopy}
                        onChange={(e) =>
                          onUpdateCopySet((prev) => ({
                            ...prev,
                            cta: { ...prev.cta, supportingCopy: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                      />
                    </label>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Primary Action Button
                        </span>
                        <input
                          type="text"
                          value={copySet.cta.primaryButtonLabel}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              cta: { ...prev.cta, primaryButtonLabel: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm font-medium text-blue-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Form Heading Prompt
                        </span>
                        <input
                          type="text"
                          value={copySet.cta.formPrompt}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              cta: { ...prev.cta, formPrompt: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Secondary Action Prompt
                        </span>
                        <input
                          type="text"
                          value={copySet.cta.secondaryActionText}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              cta: { ...prev.cta, secondaryActionText: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Reassurance Line
                        </span>
                        <input
                          type="text"
                          value={copySet.cta.reassuranceNote}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              cta: { ...prev.cta, reassuranceNote: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                    </div>

                    <div className="pt-4 border-t border-slate-200 space-y-4">
                      <label className="block">
                        <span className="block text-xs font-medium text-slate-500 mb-1.5">
                          Hours / Availability
                        </span>
                        <input
                          type="text"
                          value={copySet.cta.availabilityNote}
                          onChange={(e) =>
                            onUpdateCopySet((prev) => ({
                              ...prev,
                              cta: { ...prev.cta, availabilityNote: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                        />
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <label className="block">
                          <span className="block text-xs font-medium text-slate-500 mb-1.5">
                            Phone
                          </span>
                          <input
                            type="text"
                            value={copySet.cta.contactChannels.phoneLabel}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => ({
                                ...prev,
                                cta: {
                                  ...prev.cta,
                                  contactChannels: {
                                    ...prev.cta.contactChannels,
                                    phoneLabel: e.target.value,
                                  },
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="block text-xs font-medium text-slate-500 mb-1.5">
                            Email
                          </span>
                          <input
                            type="text"
                            value={copySet.cta.contactChannels.emailLabel}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => ({
                                ...prev,
                                cta: {
                                  ...prev.cta,
                                  contactChannels: {
                                    ...prev.cta.contactChannels,
                                    emailLabel: e.target.value,
                                  },
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="block text-xs font-medium text-slate-500 mb-1.5">
                            Address
                          </span>
                          <input
                            type="text"
                            value={copySet.cta.contactChannels.addressLabel}
                            onChange={(e) =>
                              onUpdateCopySet((prev) => ({
                                ...prev,
                                cta: {
                                  ...prev.cta,
                                  contactChannels: {
                                    ...prev.cta.contactChannels,
                                    addressLabel: e.target.value,
                                  },
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === 'seo' && (
                  <div className="space-y-5">
                    <label className="block">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium text-slate-500">Page Title</span>
                        <span className="text-xs font-mono tabular-nums text-slate-400">
                          {copySet.seo.pageTitle.length} / 60 chars
                        </span>
                      </div>
                      <input
                        type="text"
                        value={copySet.seo.pageTitle}
                        onChange={(e) =>
                          onUpdateCopySet((prev) => ({
                            ...prev,
                            seo: { ...prev.seo, pageTitle: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                      />
                    </label>

                    <label className="block">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium text-slate-500">Meta Description</span>
                        <span className="text-xs font-mono tabular-nums text-slate-400">
                          {copySet.seo.metaDescription.length} / 155 chars
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={copySet.seo.metaDescription}
                        onChange={(e) =>
                          onUpdateCopySet((prev) => ({
                            ...prev,
                            seo: { ...prev.seo, metaDescription: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none resize-y"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-slate-500 mb-1.5">
                        Recommended URL Slug
                      </span>
                      <input
                        type="text"
                        value={copySet.seo.urlSlug}
                        onChange={(e) =>
                          onUpdateCopySet((prev) => ({
                            ...prev,
                            seo: { ...prev.seo, urlSlug: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-800 outline-none"
                      />
                    </label>

                    {/* Search snippet preview */}
                    <div className="pt-5 border-t border-slate-200">
                      <p className="text-xs font-medium text-slate-500 mb-3">
                        Search Result Preview
                      </p>
                      <div className="max-w-xl space-y-1">
                        <div className="text-xs text-slate-600 font-mono">
                          example.com{copySet.seo.urlSlug}
                        </div>
                        <div className="text-lg text-blue-800 font-medium leading-snug">
                          {copySet.seo.pageTitle}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {copySet.seo.metaDescription}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section Refinement Bar */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-600 mr-1">
                  Refine {SECTION_TABS.find((t) => t.id === activeSection)?.label}:
                </span>
                {QUICK_REFINEMENTS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={isRefining || isGenerating}
                    onClick={() => onRefineSection(activeSection, preset.instruction)}
                    className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleCustomRefine} className="flex items-center gap-2">
                <input
                  type="text"
                  value={customInstruction}
                  onChange={(e) => setCustomInstruction(e.target.value)}
                  placeholder={`Ask for a specific tweak to the ${activeSection} copy...`}
                  className="flex-1 min-w-0 px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-blue-800 outline-none"
                />
                <button
                  type="submit"
                  disabled={isRefining || isGenerating || !customInstruction.trim()}
                  className="px-3.5 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-50 rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  {isRefining ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  <span>Apply</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
