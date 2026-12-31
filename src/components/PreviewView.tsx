import { useState } from 'react';
import { Check, Monitor, Smartphone } from 'lucide-react';
import { BUSINESS_META, CTA_GOAL_LABELS } from '../data/presets';
import { ConstraintImage } from './ConstraintImage';
import type { WebsiteCopySet } from '../types/copy';

interface PreviewViewProps {
  copySet: WebsiteCopySet;
  onEditInStudio: () => void;
}

export function PreviewView({ copySet, onEditInStudio }: PreviewViewProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  // Interactive lead / booking preview form state
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');
  const [guestNote, setGuestNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const meta = BUSINESS_META[copySet.brief.businessType];
  const ctaMeta = CTA_GOAL_LABELS[copySet.brief.ctaGoal];

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestContact.trim()) {
      setFormError('Please enter your name and an email or phone number.');
      return;
    }
    const emailOrPhoneValid =
      guestContact.includes('@') || guestContact.replace(/\D/g, '').length >= 7;
    if (!emailOrPhoneValid) {
      setFormError('Enter a valid email address or phone number.');
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-xl font-semibold text-slate-900">
            Live Website Preview
          </h1>
          <p className="text-sm text-slate-500">
            Ready to paste into Framer AI, Lovable, or custom HTML — edits in Studio update immediately.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-md">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`px-3 py-1.5 text-xs font-medium rounded inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                viewport === 'desktop'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`px-3 py-1.5 text-xs font-medium rounded inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                viewport === 'mobile'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onEditInStudio}
            className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            Edit Copy
          </button>
        </div>
      </div>

      {/* Preview Frame */}
      <div
        className={`mx-auto bg-white border border-slate-200 rounded-lg overflow-hidden transition-all duration-200 ${
          viewport === 'mobile' ? 'max-w-[390px]' : 'w-full'
        }`}
      >
        {/* Simulated Browser Chrome */}
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs text-slate-500 truncate">
              {copySet.seo.urlSlug || '/'}
            </span>
          </div>
          <span className="text-xs text-slate-400 truncate hidden sm:inline">
            {copySet.seo.pageTitle}
          </span>
        </div>

        {/* Simulated Business Website */}
        <div className="bg-white text-slate-900">
          {/* Site Header */}
          <div
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12' : ''} h-16 border-b border-slate-100 flex items-center justify-between gap-4`}
          >
            <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap truncate">
              {copySet.brief.businessName}
            </span>

            {viewport === 'desktop' && (
              <div className="hidden md:flex items-center gap-6 text-sm text-slate-600">
                <button
                  type="button"
                  onClick={() => scrollToSection('preview-pillars')}
                  className="hover:text-slate-900 whitespace-nowrap cursor-pointer"
                >
                  Why Us
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('preview-services')}
                  className="hover:text-slate-900 whitespace-nowrap cursor-pointer"
                >
                  Services
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('preview-about')}
                  className="hover:text-slate-900 whitespace-nowrap cursor-pointer"
                >
                  About
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => scrollToSection('preview-cta')}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copySet.homepage.primaryCtaLabel}
            </button>
          </div>

          {/* Hero Section */}
          <div
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12 py-14 lg:py-20' : 'py-10'}`}
          >
            <div
              className={`grid gap-10 items-stretch ${
                viewport === 'desktop' ? 'lg:grid-cols-12' : 'grid-cols-1'
              }`}
            >
              <div
                className={`${
                  viewport === 'desktop' ? 'lg:col-span-6 flex flex-col justify-center' : ''
                }`}
              >
                <p className="text-xs font-medium text-slate-500 mb-4">
                  {copySet.homepage.heroKicker}
                </p>
                <h2
                  className={`font-display font-semibold tracking-tight text-slate-900 text-balance leading-[1.08] ${
                    viewport === 'mobile'
                      ? 'text-3xl'
                      : 'text-4xl lg:text-[52px]'
                  }`}
                >
                  {copySet.homepage.heroHeadline}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-xl">
                  {copySet.homepage.heroSubheadline}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('preview-cta')}
                    className="px-5 py-3 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md whitespace-nowrap cursor-pointer transition-colors"
                  >
                    {copySet.homepage.primaryCtaLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('preview-services')}
                    className="text-sm font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap cursor-pointer"
                  >
                    {copySet.homepage.secondaryCtaLabel}
                  </button>
                </div>
              </div>

              <div className={viewport === 'desktop' ? 'lg:col-span-6' : ''}>
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] w-full rounded-md overflow-hidden bg-slate-100 border border-slate-200">
                  <ConstraintImage
                    src={meta.heroImage}
                    alt={meta.heroAlt}
                    fallbackLabel={copySet.brief.businessName}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Value Pillars */}
          <div
            id="preview-pillars"
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12' : ''} py-14 border-t border-slate-100 bg-slate-50/70`}
          >
            <div
              className={`grid gap-8 ${
                viewport === 'desktop' ? 'md:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {copySet.homepage.valuePillars.map((pillar) => (
                <div key={pillar.number} className="space-y-2.5">
                  <div className="font-mono text-xs text-slate-400 tabular-nums">
                    {pillar.number}.
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Services Section */}
          <div
            id="preview-services"
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12 py-16' : 'py-12'} border-t border-slate-100`}
          >
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                {copySet.services.sectionHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {copySet.services.sectionIntro}
              </p>
            </div>

            <div
              className={`grid gap-6 ${
                viewport === 'desktop' ? 'md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {copySet.services.items.map((item) => (
                <article
                  key={item.number}
                  className="p-6 border border-slate-200 rounded-md flex flex-col justify-between gap-5 bg-white"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {item.number}.
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {item.durationOrScope}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-800">
                      {item.headline}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">{item.benefitLine}</p>
                    <button
                      type="button"
                      onClick={() => scrollToSection('preview-cta')}
                      className="text-xs font-semibold text-blue-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {item.ctaLabel} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* About / Trust Strip */}
          <div
            id="preview-about"
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12' : ''} py-14 border-t border-slate-100 bg-slate-50/70`}
          >
            <div
              className={`grid gap-8 items-center ${
                viewport === 'desktop' ? 'lg:grid-cols-12' : 'grid-cols-1'
              }`}
            >
              <div className={viewport === 'desktop' ? 'lg:col-span-5' : ''}>
                <div className="aspect-[4/3] w-full rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                  <ConstraintImage
                    src={meta.serviceImage}
                    alt={meta.serviceAlt}
                    fallbackLabel={`${copySet.brief.businessName} craft`}
                  />
                </div>
              </div>
              <div className={viewport === 'desktop' ? 'lg:col-span-7 space-y-4' : 'space-y-4'}>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                  {copySet.homepage.aboutHeading}
                </h2>
                <p className="text-base leading-relaxed text-slate-600 max-w-2xl">
                  {copySet.homepage.aboutParagraph}
                </p>
                <p className="text-sm font-medium text-slate-800 pt-2 border-t border-slate-200">
                  {copySet.homepage.trustStatement}
                </p>
              </div>
            </div>
          </div>

          {/* Conversion CTA Section with working enquiry form */}
          <div
            id="preview-cta"
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12 py-16' : 'py-12'} bg-slate-900 text-white`}
          >
            <div
              className={`grid gap-10 items-start ${
                viewport === 'desktop' ? 'lg:grid-cols-12' : 'grid-cols-1'
              }`}
            >
              <div className={viewport === 'desktop' ? 'lg:col-span-6 space-y-5' : 'space-y-5'}>
                <div className="max-w-xs aspect-[16/10] rounded-md overflow-hidden border border-slate-700 bg-slate-800">
                  <ConstraintImage
                    src={ctaMeta.image}
                    alt={ctaMeta.imageAlt}
                    fallbackLabel={ctaMeta.label}
                  />
                </div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-balance">
                  {copySet.cta.sectionHeadline}
                </h2>
                <p className="text-base leading-relaxed text-slate-300 max-w-lg">
                  {copySet.cta.supportingCopy}
                </p>
                <p className="text-sm text-slate-400">
                  {copySet.cta.secondaryActionText}
                </p>

                <div className="pt-4 border-t border-slate-800 space-y-1.5 text-sm text-slate-300">
                  <p>{copySet.cta.availabilityNote}</p>
                  <p className="font-mono text-xs text-slate-400">
                    {copySet.cta.contactChannels.phoneLabel} · {copySet.cta.contactChannels.emailLabel}
                  </p>
                  <p className="text-xs text-slate-400">
                    {copySet.cta.contactChannels.addressLabel}
                  </p>
                </div>
              </div>

              <div
                className={`${
                  viewport === 'desktop' ? 'lg:col-span-6' : ''
                } bg-white text-slate-900 p-6 rounded-md`}
              >
                <h3 className="font-display text-lg font-semibold mb-4">
                  {copySet.cta.formPrompt}
                </h3>

                {formSubmitted ? (
                  <div className="py-6 space-y-3">
                    <div className="inline-flex items-center gap-2 text-emerald-800 font-medium text-sm">
                      <Check className="w-4 h-4" />
                      <span>Preview enquiry captured</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      Thanks, {guestName}. In a live Framer or Lovable build, this confirmation reassures visitors while sending details to {copySet.cta.contactChannels.emailLabel}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setGuestName('');
                        setGuestContact('');
                        setGuestNote('');
                      }}
                      className="text-xs font-medium text-blue-800 hover:underline cursor-pointer"
                    >
                      Reset preview form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePreviewSubmit} className="space-y-3.5" noValidate>
                    <label className="block">
                      <span className="block text-xs font-medium text-slate-600 mb-1">
                        Your Name
                      </span>
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Maya Patel"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:border-blue-800 outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs font-medium text-slate-600 mb-1">
                        Email or Phone
                      </span>
                      <input
                        type="text"
                        value={guestContact}
                        onChange={(e) => setGuestContact(e.target.value)}
                        placeholder="maya@example.com"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:border-blue-800 outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs font-medium text-slate-600 mb-1">
                        Brief Note
                      </span>
                      <textarea
                        rows={2}
                        value={guestNote}
                        onChange={(e) => setGuestNote(e.target.value)}
                        placeholder="Preferred day, service, or question"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:border-blue-800 outline-none resize-none"
                      />
                    </label>
                    {formError && (
                      <p role="alert" className="text-xs text-red-700 font-medium">
                        {formError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors cursor-pointer min-h-[42px]"
                    >
                      {copySet.cta.primaryButtonLabel}
                    </button>
                    <p className="text-xs text-slate-500 text-center">
                      {copySet.cta.reassuranceNote}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Site Footer */}
          <footer
            className={`px-6 ${viewport === 'desktop' ? 'md:px-12' : ''} py-6 bg-slate-950 text-slate-400 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`}
          >
            <span>{copySet.brief.businessName} · {copySet.brief.location}</span>
            <span>{copySet.cta.availabilityNote}</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
