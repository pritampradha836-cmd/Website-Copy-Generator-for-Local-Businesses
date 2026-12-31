import { useState } from 'react';
import { ArrowUpRight, Search, Trash2 } from 'lucide-react';
import { BUSINESS_META, CTA_GOAL_LABELS, TONE_LABELS } from '../data/presets';
import { ConstraintImage } from './ConstraintImage';
import type { BusinessType, WebsiteCopySet } from '../types/copy';
import { countCopyWords } from '../utils/exportPack';

interface LibraryViewProps {
  items: WebsiteCopySet[];
  activeId: string;
  onOpenCopySet: (item: WebsiteCopySet) => void;
  onDeleteCopySet: (id: string) => void;
  onStartNew: () => void;
}

const FILTER_OPTIONS: { id: 'all' | BusinessType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'salon', label: 'Salon' },
  { id: 'cafe', label: 'Cafe' },
  { id: 'clinic', label: 'Clinic' },
  { id: 'agency', label: 'Agency' },
];

export function LibraryView({
  items,
  activeId,
  onOpenCopySet,
  onDeleteCopySet,
  onStartNew,
}: LibraryViewProps) {
  const [filter, setFilter] = useState<'all' | BusinessType>('all');
  const [query, setQuery] = useState('');

  const filtered = items.filter((item) => {
    if (filter !== 'all' && item.brief.businessType !== filter) return false;
    if (!query.trim()) return true;
    const hay = [
      item.brief.businessName,
      item.brief.location,
      item.brief.coreOffer,
      item.homepage.heroHeadline,
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
            Copy Library
          </h1>
          <p className="mt-1.5 text-base text-slate-600">
            Starter local-business templates and copy packs you saved in this browser.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNew}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md whitespace-nowrap cursor-pointer min-h-[40px]"
        >
          Back to Studio
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-md w-fit overflow-x-auto max-w-full"
          role="tablist"
          aria-label="Filter library by business type"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <label className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search businesses or headlines..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-blue-800 outline-none"
          />
        </label>
      </div>

      {/* Library List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
          <p className="font-display text-lg font-medium text-slate-900">
            No matching copy sets
          </p>
          <p className="text-sm text-slate-500">
            Clear your search or filter, or generate a new copy pack in the Studio.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const meta = BUSINESS_META[item.brief.businessType];
            const isCurrent = item.id === activeId;
            const dateStr = new Date(item.updatedAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });
            const words = countCopyWords(item);

            return (
              <article
                key={item.id}
                className={`bg-white border rounded-lg overflow-hidden flex flex-col justify-between transition-colors ${
                  isCurrent ? 'border-blue-800' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-[16/9] w-full bg-slate-100 border-b border-slate-100">
                  <ConstraintImage
                    src={meta.heroImage}
                    alt={meta.heroAlt}
                    fallbackLabel={item.brief.businessName}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                          <span>{meta.shortLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.brief.location}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.source === 'preset' ? 'Starter template' : 'Saved pack'}</span>
                        </p>
                        <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 truncate">
                          {item.brief.businessName}
                        </h2>
                      </div>

                      {isCurrent && (
                        <span className="text-xs font-medium text-blue-800 whitespace-nowrap shrink-0">
                          Active
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-medium text-slate-800">
                      “{item.homepage.heroHeadline}”
                    </p>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {item.homepage.heroSubheadline}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                      <span>{TONE_LABELS[item.brief.toneProfile].label}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CTA_GOAL_LABELS[item.brief.ctaGoal].label}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{words}w</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{dateStr}</span>
                    </p>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.source !== 'preset' && (
                        <button
                          type="button"
                          onClick={() => onDeleteCopySet(item.id)}
                          aria-label={`Delete ${item.brief.businessName}`}
                          className="p-2 text-slate-400 hover:text-red-700 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenCopySet(item)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
