import { useEffect, useState } from 'react';
import { ExportModal } from './components/ExportModal';
import { Header } from './components/Header';
import { LibraryView } from './components/LibraryView';
import { PreviewView } from './components/PreviewView';
import { PromptLogicView } from './components/PromptLogicView';
import { StudioView } from './components/StudioView';
import { BUSINESS_META, PRESET_COPY_SETS } from './data/presets';
import type {
  AppView,
  BusinessType,
  ClientBrief,
  CopySectionKey,
  WebsiteCopySet,
} from './types/copy';

const STORAGE_KEY = 'copyledger_saved_packs_v1';

function loadSavedPacks(): WebsiteCopySet[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('studio');
  const [savedPacks, setSavedPacks] = useState<WebsiteCopySet[]>(() => loadSavedPacks());
  const [copySet, setCopySet] = useState<WebsiteCopySet>(PRESET_COPY_SETS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPacks));
    } catch {
      // ignore storage quota errors
    }
  }, [savedPacks]);

  const handleUpdateBrief = (patch: Partial<ClientBrief>) => {
    setCopySet((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      brief: { ...prev.brief, ...patch },
    }));
  };

  const handleLoadPresetForType = (type: BusinessType) => {
    const preset = PRESET_COPY_SETS.find((p) => p.brief.businessType === type);
    if (preset) {
      setCopySet(structuredClone(preset));
      setErrorMessage(null);
    }
  };

  const handleSwitchBusinessType = (type: BusinessType) => {
    if (copySet.source === 'preset') {
      handleLoadPresetForType(type);
      return;
    }
    const meta = BUSINESS_META[type];
    handleUpdateBrief({
      businessType: type,
      toneProfile: meta.defaultTone,
      ctaGoal: meta.defaultCta,
    });
  };

  const handleUpdateCopySet = (updater: (prev: WebsiteCopySet) => WebsiteCopySet) => {
    setCopySet((prev) => {
      const next = updater(prev);
      return { ...next, updatedAt: new Date().toISOString() };
    });
  };

  const handleGenerateFull = async () => {
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brief: copySet.brief }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not generate website copy.');
      }

      const now = new Date().toISOString();
      const generatedPack: WebsiteCopySet = {
        id: `pack-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
        source: 'generated',
        brief: { ...copySet.brief },
        homepage: data.homepage,
        services: data.services,
        cta: data.cta,
        seo: data.seo,
        promptLogic: data.promptLogic,
      };

      setCopySet(generatedPack);
      setSavedPacks((prev) => [generatedPack, ...prev].slice(0, 25));
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong while generating copy.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefineSection = async (section: CopySectionKey, instruction: string) => {
    setIsRefining(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/refine-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brief: copySet.brief,
          section,
          currentSection: copySet[section],
          instruction,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not refine this section.');
      }

      setCopySet((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        source: prev.source === 'preset' ? 'generated' : prev.source,
        [section]: data.data,
      }));
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong while refining this section.'
      );
    } finally {
      setIsRefining(false);
    }
  };

  const handleSaveToLibrary = () => {
    const now = new Date().toISOString();
    const isPresetId = copySet.id.startsWith('preset-');
    const savedItem: WebsiteCopySet = {
      ...copySet,
      id: isPresetId ? `pack-${Date.now()}` : copySet.id,
      source: 'generated',
      updatedAt: now,
    };

    setCopySet(savedItem);
    setSavedPacks((prev) => {
      const exists = prev.some((item) => item.id === savedItem.id);
      if (exists) {
        return prev.map((item) => (item.id === savedItem.id ? savedItem : item));
      }
      return [savedItem, ...prev];
    });
    setSaveFeedback(true);
    window.setTimeout(() => setSaveFeedback(false), 1800);
  };

  const handleOpenCopySet = (item: WebsiteCopySet) => {
    setCopySet(structuredClone(item));
    setErrorMessage(null);
    setActiveView('studio');
  };

  const handleDeleteCopySet = (id: string) => {
    setSavedPacks((prev) => prev.filter((item) => item.id !== id));
  };

  const allLibraryItems = [...savedPacks, ...PRESET_COPY_SETS];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-slate-900">
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenExport={() => setExportOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'studio' && (
          <StudioView
            copySet={copySet}
            isGenerating={isGenerating}
            isRefining={isRefining}
            errorMessage={errorMessage}
            saveFeedback={saveFeedback}
            onUpdateBrief={handleUpdateBrief}
            onSwitchBusinessType={handleSwitchBusinessType}
            onLoadPresetForType={handleLoadPresetForType}
            onUpdateCopySet={handleUpdateCopySet}
            onGenerateFull={handleGenerateFull}
            onRefineSection={handleRefineSection}
            onSaveToLibrary={handleSaveToLibrary}
            onGoToPreview={() => setActiveView('preview')}
            onDismissError={() => setErrorMessage(null)}
          />
        )}

        {activeView === 'preview' && (
          <PreviewView
            copySet={copySet}
            onEditInStudio={() => setActiveView('studio')}
          />
        )}

        {activeView === 'prompt-logic' && (
          <PromptLogicView
            copySet={copySet}
            onOpenExport={() => setExportOpen(true)}
          />
        )}

        {activeView === 'library' && (
          <LibraryView
            items={allLibraryItems}
            activeId={copySet.id}
            onOpenCopySet={handleOpenCopySet}
            onDeleteCopySet={handleDeleteCopySet}
            onStartNew={() => setActiveView('studio')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <span>CopyLedger · Website copy & prompt documentation studio</span>
          <span>Local business presets: Salon, Cafe, Clinic, Agency</span>
        </div>
      </footer>

      <ExportModal
        open={exportOpen}
        copySet={copySet}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
