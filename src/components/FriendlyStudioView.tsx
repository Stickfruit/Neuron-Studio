import { KeyboardEvent } from "react";
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  Download,
  Eye,
  Globe,
  Loader2,
  Moon,
  RotateCcw,
  ShieldAlert,
  Sun,
} from "lucide-react";
import { ImageAttachmentBar } from "./ImageAttachmentBar";
import { UploadedImageItem } from "../lib/neuronIntroInjector";
import {
  SUPPORTED_LANGUAGES,
  SupportedLang,
  Translations,
} from "../i18n/translations";

interface FriendlyStudioViewProps {
  t: Translations;
  language: SupportedLang;
  onLanguageChange: (lang: SupportedLang) => void;
  onSwitchToProfessional: () => void;
  prompt: string;
  onPromptChange: (val: string) => void;
  onSubmit: () => void;
  isGenerating: boolean;
  error: string | null;
  selectedModel: string;
  onModelChange: (model: string) => void;
  introEnabled: boolean;
  onIntroEnabledChange: (enabled: boolean) => void;
  images: UploadedImageItem[];
  onImagesChange: (images: UploadedImageItem[]) => void;
  title: string;
  onTitleChange: (title: string) => void;
  rawHtml: string;
  injectedHtml: string;
  replayKey: number;
  onReplayIntro: () => void;
  onSaveProject: () => void;
  isSaved: boolean;
  onDownloadHtml: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
}

export function FriendlyStudioView({
  t,
  language,
  onLanguageChange,
  onSwitchToProfessional,
  prompt,
  onPromptChange,
  onSubmit,
  isGenerating,
  error,
  selectedModel,
  onModelChange,
  introEnabled,
  onIntroEnabledChange,
  images,
  onImagesChange,
  title,
  onTitleChange,
  rawHtml,
  injectedHtml,
  replayKey,
  onReplayIntro,
  onSaveProject,
  isSaved,
  onDownloadHtml,
  isDarkTheme,
  onToggleTheme,
}: FriendlyStudioViewProps) {
  const isProModel = selectedModel === "neuron-pro";

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isGenerating && prompt.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden bg-slate-50 dark:bg-[#0B0D12]">
      {/* Friendly Guided Left Panel */}
      <aside className="w-full lg:w-[440px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#10131C] flex flex-col h-full overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Workspace Mode & Language Row */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm">
                {t.modeFriendly}
              </span>
              <button
                type="button"
                onClick={onSwitchToProfessional}
                className="px-2.5 py-1 text-xs font-medium rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t.modeProfessional}
              </button>
            </div>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <select
                aria-label={t.languageLabel}
                value={language}
                onChange={(e) =>
                  onLanguageChange(e.target.value as SupportedLang)
                }
                className="bg-slate-100 dark:bg-[#171B26] border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.friendlyHeroTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.friendlyHeroSubtitle}
            </p>
          </div>

          {/* Prompt Composer Card */}
          <div className="space-y-3">
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => onPromptChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                rawHtml.trim()
                  ? t.promptPlaceholderExisting
                  : t.promptPlaceholderNew
              }
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#151923] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 resize-none leading-relaxed"
            />

            <ImageAttachmentBar
              images={images}
              onImagesChange={onImagesChange}
              t={t}
            />

            <button
              type="button"
              disabled={isGenerating || !prompt.trim()}
              onClick={onSubmit}
              className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-45 disabled:pointer-events-none text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t.building}
                </>
              ) : rawHtml.trim() ? (
                t.updatePage
              ) : (
                t.buildPage
              )}
            </button>

            {error && (
              <div
                role="alert"
                className="rounded-xl p-3 border border-red-300 dark:border-red-500/30 bg-red-50 dark:bg-red-950/30 flex items-start gap-2 text-xs text-red-800 dark:text-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Simple Controls: Tone + Intro vs Watermark */}
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-white/10">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                {t.friendlyStyleToggle}
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => onModelChange("gemini-4-hydrogen")}
                  className={`py-2 px-2.5 text-xs font-medium rounded-lg transition-colors ${
                    !isProModel
                      ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {t.friendlyStandardToggle}
                </button>
                <button
                  type="button"
                  onClick={() => onModelChange("neuron-pro")}
                  className={`py-2 px-2.5 text-xs font-medium rounded-lg transition-colors ${
                    isProModel
                      ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {t.friendlyFormalToggle}
                </button>
              </div>
              {isProModel && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.modelProHint}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t.friendlyIntroToggleLabel}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={introEnabled}
                  onClick={() => onIntroEnabledChange(!introEnabled)}
                  className={`px-3 py-1 text-xs font-medium rounded-lg border transition-colors ${
                    introEnabled
                      ? "bg-violet-600 border-violet-600 text-white"
                      : "bg-slate-100 dark:bg-white/5 border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {introEnabled ? t.introOn : t.introRemoved}
                </button>
              </div>
              {!introEnabled && (
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 text-[11px] text-amber-800 dark:text-amber-200 leading-relaxed">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{t.watermarkNotice}</span>
                </div>
              )}
            </div>
          </div>

          {/* Popular Starting Ideas */}
          <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.friendlyQuickGoals}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {t.friendlyGoals.map((goal) => (
                <button
                  key={goal.title}
                  type="button"
                  onClick={() => onPromptChange(goal.prompt)}
                  className="text-left p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#161A25] hover:border-violet-400 dark:hover:border-violet-500/60 transition-colors"
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {goal.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                    {goal.prompt}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Friendly Live Preview Canvas */}
      <section className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-slate-100 dark:bg-[#090B10]">
        <div className="min-h-12 px-4 py-2 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1017] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <input
            type="text"
            aria-label={t.colTitle}
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="text-sm font-semibold text-slate-900 dark:text-slate-100 bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-white/10 focus:border-violet-500 rounded-md px-2 py-1 focus:outline-none min-w-[140px] max-w-[260px] truncate"
          />

          <div className="flex items-center gap-2 flex-wrap">
            {introEnabled ? (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-violet-500" />
                {t.replayIntro}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                {t.watermarkActive}
              </span>
            )}

            <button
              type="button"
              onClick={onSaveProject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap"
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
              onClick={onDownloadHtml}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              {t.exportHtml}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {isDarkTheme ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 p-3 sm:p-5 overflow-hidden">
          <div className="w-full h-full rounded-xl border border-slate-200 dark:border-white/10 bg-[#06070c] shadow-xl overflow-hidden relative">
            {rawHtml.trim() ? (
              <iframe
                key={replayKey}
                title={`${title} preview`}
                srcDoc={injectedHtml}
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
                <p className="text-sm font-medium text-white">{t.synthesizing}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
