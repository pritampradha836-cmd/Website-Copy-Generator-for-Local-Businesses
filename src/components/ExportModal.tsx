import { useState } from 'react';
import { Check, Copy, Download, FileCode2, FileJson, FileText, X } from 'lucide-react';
import type { WebsiteCopySet } from '../types/copy';
import {
  buildGitHubReadmeMarkdown,
  buildWordDocumentHtml,
  countCopyWords,
  slugifyFilename,
  triggerFileDownload,
} from '../utils/exportPack';

interface ExportModalProps {
  open: boolean;
  copySet: WebsiteCopySet;
  onClose: () => void;
}

export function ExportModal({ open, copySet, onClose }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const baseName = slugifyFilename(copySet.brief.businessName);
  const readmeMarkdown = buildGitHubReadmeMarkdown(copySet);
  const wordCount = countCopyWords(copySet);

  const handleDownloadReadme = () => {
    triggerFileDownload(`${baseName}-README.md`, readmeMarkdown, 'text/markdown;charset=utf-8');
  };

  const handleDownloadWord = () => {
    const html = buildWordDocumentHtml(copySet);
    triggerFileDownload(`${baseName}-copy-pack.doc`, html, 'application/msword;charset=utf-8');
  };

  const handleDownloadJson = () => {
    triggerFileDownload(
      `${baseName}-copy-pack.json`,
      JSON.stringify(copySet, null, 2),
      'application/json;charset=utf-8'
    );
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(readmeMarkdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-lg w-full max-w-2xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2
              id="export-modal-title"
              className="font-display text-xl font-semibold text-slate-900"
            >
              Export Copy Deliverable
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {copySet.brief.businessName} · <span className="font-mono tabular-nums">{wordCount} words</span> · Includes Homepage, Services, CTA, SEO, and Prompt Logic.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-2 text-slate-400 hover:text-slate-900 rounded-md hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 divide-y divide-slate-200">
          <div className="pb-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <FileCode2 className="w-5 h-5 text-slate-700 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  GitHub Repository README.md
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Clean Markdown documenting client brief, system prompt, conversion rules, and complete output copy.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadReadme}
              className="px-3.5 py-2 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .md</span>
            </button>
          </div>

          <div className="py-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-slate-700 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Google Docs / MS Word Handout
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Formatted document ready to open in MS Word or import straight into Google Docs for client sign-off.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadWord}
              className="px-3.5 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .doc</span>
            </button>
          </div>

          <div className="py-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <FileJson className="w-5 h-5 text-slate-700 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Structured JSON Pack
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Machine-readable bundle with inputs, prompt strings, and copy fields for repeatable AI workflows.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="px-3.5 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .json</span>
            </button>
          </div>

          <div className="pt-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Copy className="w-5 h-5 text-slate-700 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Clipboard for Framer AI / Lovable
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Copy the full structured Markdown packet to paste directly into your page builder prompt.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyAll}
              className="px-3.5 py-2 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy All</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
