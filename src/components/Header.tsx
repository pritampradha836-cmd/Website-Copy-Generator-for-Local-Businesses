import type { AppView } from '../types/copy';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onOpenExport: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'studio', label: 'Studio' },
  { id: 'preview', label: 'Preview' },
  { id: 'prompt-logic', label: 'Prompt Logic' },
  { id: 'library', label: 'Library' },
];

export function Header({ activeView, onSelectView, onOpenExport }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectView('studio')}
          className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-blue-800 transition-colors"
        >
          CopyLedger
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-800"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Export Pack
          </button>
        </div>
      </div>

      {/* Mobile compact single-row view switcher */}
      <nav
        className="md:hidden flex items-center gap-1 px-4 pb-2 overflow-x-auto border-t border-slate-100"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-md transition-colors min-h-[40px] ${
                isActive
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
