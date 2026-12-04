import { useMemo, useState } from "react";
import {
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  Monitor,
  Moon,
  RotateCcw,
  Smartphone,
  SplitSquareHorizontal,
  Sun,
  Tablet,
} from "lucide-react";
import { Translations } from "../i18n/translations";

export type ViewMode = "preview" | "code" | "split";
export type DeviceWidth = "desktop" | "tablet" | "mobile";

interface WorkspaceViewportProps {
  t: Translations;
  title: string;
  onTitleChange: (nextTitle: string) => void;
  rawHtml: string;
  previewHtml?: string;
  injectedHtml: string;
  introEnabled: boolean;
  replayKey: number;
  onReplayIntro: () => void;
  onSaveProject: () => void;
  isSaved: boolean;
  onDownloadHtml: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
  isGenerating: boolean;
}

export function WorkspaceViewport({
  t,
  title,
  onTitleChange,
  rawHtml,
  previewHtml,
  injectedHtml,
  introEnabled,
  replayKey,
  onReplayIntro,
  onSaveProject,
  isSaved,
  onDownloadHtml,
  isDarkTheme,
  onToggleTheme,
  isGenerating,
}: WorkspaceViewportProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("preview");
  const [device, setDevice] = useState<DeviceWidth>("desktop");
  const [copied, setCopied] = useState(false);
  const [showInjectedInCode, setShowInjectedInCode] = useState(true);

  const displayedCode = showInjectedInCode ? injectedHtml : rawHtml;
  const codeLines = useMemo(() => displayedCode.split("\n"), [displayedCode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(injectedHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const frameWidthClass =
    device === "mobile"
      ? "w-[390px] max-w-full"
      : device === "tablet"
      ? "w-[768px] max-w-full"
      : "w-full";

  return (
    <section className="flex-1 flex flex-col min-w-0 h-full bg-slate-100 dark:bg-[#090B10] overflow-hidden">
      {/* Studio Viewport Toolbar */}
      <div className="min-h-12 px-4 py-2 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1017] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <input
            type="text"
            aria-label={t.colTitle}
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="text-sm font-semibold text-slate-900 dark:text-slate-100 bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-white/10 focus:border-violet-500 rounded-md px-2 py-1 focus:outline-none min-w-[140px] max-w-[240px] truncate"
          />

          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === "preview"
                  ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {t.preview}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("code")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === "code"
                  ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              {t.code}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === "split"
                  ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <SplitSquareHorizontal className="w-3.5 h-3.5" />
              {t.split}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {viewMode !== "code" && (
            <div className="hidden md:flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <button
                type="button"
                title="Desktop"
                aria-label="Desktop"
                onClick={() => setDevice("desktop")}
                className={`p-1.5 rounded-md transition-colors ${
                  device === "desktop"
                    ? "bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Tablet"
                aria-label="Tablet"
                onClick={() => setDevice("tablet")}
                className={`p-1.5 rounded-md transition-colors ${
                  device === "tablet"
                    ? "bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Mobile"
                aria-label="Mobile"
                onClick={() => setDevice("mobile")}
                className={`p-1.5 rounded-md transition-colors ${
                  device === "mobile"
                    ? "bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {introEnabled ? (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-violet-500" />
              {t.replayIntro}
            </button>
          ) : (
            <span className="text-xs font-medium text-amber-700 dark:text-amber-300 px-2 whitespace-nowrap shrink-0">
              {t.watermarkActive}
            </span>
          )}

          <button
            type="button"
            onClick={onSaveProject}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" />
                {t.saved}
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5" />
                {t.save}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                {t.copied}
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                {t.copy}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadHtml}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            {t.exportHtml}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
          >
            {isDarkTheme ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {(viewMode === "preview" || viewMode === "split") && (
          <div className="flex-1 flex items-center justify-center p-3 sm:p-4 overflow-hidden relative">
            <div
              className={`${frameWidthClass} h-full rounded-xl border border-slate-200 dark:border-white/10 bg-[#06070c] shadow-xl overflow-hidden transition-all duration-200 relative`}
            >
              {rawHtml.trim() ? (
                <iframe
                  key={replayKey}
                  title={`${title} live preview`}
                  srcDoc={previewHtml ?? injectedHtml}
                  sandbox="allow-scripts allow-forms allow-modals allow-same-origin"
                  className="w-full h-full border-0 block bg-white"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-[#0B0E15] text-slate-200">
                  <div className="w-12 h-12 rounded-full border border-violet-500/30 bg-violet-500/10 flex items-center justify-center mb-4">
                    <Eye className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {t.readyTitle}
                  </h3>
                  <p className="text-xs text-slate-400 max-w-sm mt-1.5 leading-relaxed">
                    {t.readySubtitle}
                  </p>
                </div>
              )}
              {isGenerating && (
                <div className="absolute inset-0 bg-[#06070c]/75 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                  <div className="w-10 h-10 rounded-full border-2 border-violet-500/30 border-t-violet-400 animate-spin mb-3" />
                  <p className="text-sm font-medium text-white">
                    {t.synthesizing}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {(viewMode === "code" || viewMode === "split") && (
          <div
            className={`${
              viewMode === "split"
                ? "w-[46%] border-l border-slate-200 dark:border-white/10"
                : "flex-1"
            } flex flex-col bg-[#0B0E14] text-slate-200 min-h-0 overflow-hidden`}
          >
            <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-4 bg-[#10141D] shrink-0">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-slate-400">
                  index.html · {codeLines.length} lines
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowInjectedInCode((v) => !v)}
                  className="px-2.5 py-1 text-[11px] font-medium rounded border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                >
                  {showInjectedInCode
                    ? "HTML + Neuron Branding"
                    : "Page Body Only"}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-6">
              <table className="w-full border-collapse">
                <tbody>
                  {codeLines.map((line, i) => (
                    <tr key={i} className="hover:bg-white/[0.03]">
                      <td className="select-none pr-4 text-right text-slate-600 w-10 align-top">
                        {i + 1}
                      </td>
                      <td className="whitespace-pre text-slate-200 break-all">
                        {line}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
