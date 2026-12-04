import { useRef, KeyboardEvent } from "react";
import {
  AlertCircle,
  ArrowUp,
  Globe,
  Loader2,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import {
  INTRO_DURATION_MS,
  IntroSpeed,
  UploadedImageItem,
} from "../lib/neuronIntroInjector";
import {
  SUPPORTED_LANGUAGES,
  SupportedLang,
  Translations,
} from "../i18n/translations";
import { ImageAttachmentBar } from "./ImageAttachmentBar";

export interface ChatTurn {
  id: string;
  role: "user" | "studio";
  text: string;
  timestamp: string;
}

interface PromptSidebarProps {
  t: Translations;
  language: SupportedLang;
  onLanguageChange: (lang: SupportedLang) => void;
  onSwitchToFriendly: () => void;
  prompt: string;
  onPromptChange: (val: string) => void;
  onSubmit: () => void;
  isGenerating: boolean;
  error: string | null;
  history: ChatTurn[];
  selectedModel: string;
  onModelChange: (model: string) => void;
  stylePreset: string;
  onStylePresetChange: (preset: string) => void;
  introEnabled: boolean;
  onIntroEnabledChange: (enabled: boolean) => void;
  introSpeed: IntroSpeed;
  onIntroSpeedChange: (speed: IntroSpeed) => void;
  images: UploadedImageItem[];
  onImagesChange: (images: UploadedImageItem[]) => void;
  hasExistingHtml: boolean;
}

const STYLE_PRESETS = [
  "Auto",
  "Dark Editorial",
  "Minimal Swiss",
  "Warm Craft",
  "Technical Precision",
];

export function PromptSidebar({
  t,
  language,
  onLanguageChange,
  onSwitchToFriendly,
  prompt,
  onPromptChange,
  onSubmit,
  isGenerating,
  error,
  history,
  selectedModel,
  onModelChange,
  stylePreset,
  onStylePresetChange,
  introEnabled,
  onIntroEnabledChange,
  introSpeed,
  onIntroSpeedChange,
  images,
  onImagesChange,
  hasExistingHtml,
}: PromptSidebarProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isGenerating && prompt.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <aside className="w-full lg:w-[390px] xl:w-[410px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#10131C] flex flex-col h-full overflow-hidden">
      {/* Studio Configuration Strip */}
      <div className="p-4 border-b border-slate-200 dark:border-white/10 space-y-3 shrink-0">
        {/* Mode + Language Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={onSwitchToFriendly}
              className="px-2.5 py-1 text-[11px] font-medium rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.modeFriendly}
            </button>
            <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm">
              {t.modeProfessional}
            </span>
          </div>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <select
              aria-label={t.languageLabel}
              value={language}
              onChange={(e) =>
                onLanguageChange(e.target.value as SupportedLang)
              }
              className="bg-white dark:bg-[#171B26] border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-[11px] focus:outline-none focus:border-violet-500"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <SlidersHorizontal className="w-3.5 h-3.5 text-violet-500" />
            <span>{t.buildConfig}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.modelLabel}
            </span>
            <select
              value={selectedModel}
              onChange={(e) => onModelChange(e.target.value)}
              className="w-full h-9 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
            >
              <option value="gemini-4-hydrogen">{t.modelFlash}</option>
              <option value="neuron-pro">{t.modelPro}</option>
              <option value="gemini-3.1-flash-lite">{t.modelLite}</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.styleLabel}
            </span>
            <select
              value={stylePreset}
              onChange={(e) => onStylePresetChange(e.target.value)}
              className="w-full h-9 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
            >
              {STYLE_PRESETS.map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
            </select>
          </label>
        </div>

        {selectedModel === "neuron-pro" && (
          <p className="text-[11px] text-violet-700 dark:text-violet-300 leading-snug">
            {t.modelProHint}
          </p>
        )}

        {/* Intro Toggle + Permanent Watermark Rule */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.introLabel}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={introEnabled}
              onClick={() => onIntroEnabledChange(!introEnabled)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors ${
                introEnabled
                  ? "bg-violet-600 border-violet-600 text-white"
                  : "bg-white dark:bg-white/5 border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300"
              }`}
            >
              {introEnabled ? t.introOn : t.introRemoved}
            </button>
          </div>

          {introEnabled ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>{t.introPacing}</span>
                <span className="font-mono">
                  {(INTRO_DURATION_MS[introSpeed] / 1000).toFixed(1)}s
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                {(
                  [
                    ["brief", t.pacingBrief],
                    ["standard", t.pacingStandard],
                    ["cinematic", t.pacingCinematic],
                  ] as Array<[IntroSpeed, string]>
                ).map(([spd, label]) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => onIntroSpeedChange(spd)}
                    className={`py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                      introSpeed === spd
                        ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 text-[11px] text-amber-800 dark:text-amber-200 leading-snug">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{t.watermarkNotice}</span>
            </div>
          )}
        </div>
      </div>

      {/* Prompt History Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <div className="space-y-4 py-1">
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.describeTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {t.describeSubtitle}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.starterPromptsLabel}
              </div>
              <div className="space-y-2">
                {t.starterPrompts.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      onPromptChange(sample);
                      textareaRef.current?.focus();
                    }}
                    className="w-full text-left p-2.5 text-xs leading-relaxed rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161A25] hover:border-violet-400 dark:hover:border-violet-500/60 text-slate-700 dark:text-slate-300 transition-colors"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((turn) => (
              <div
                key={turn.id}
                className={`rounded-xl p-3 text-xs leading-relaxed border ${
                  turn.role === "user"
                    ? "bg-white dark:bg-[#171B26] border-slate-200 dark:border-white/10 text-slate-900 dark:text-slate-100"
                    : "bg-violet-50/70 dark:bg-violet-950/25 border-violet-200/70 dark:border-violet-500/20 text-slate-700 dark:text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  <span className="font-medium">
                    {turn.role === "user" ? "Prompt" : "Neuron Studio"}
                  </span>
                  <span className="font-mono">{turn.timestamp}</span>
                </div>
                <p className="whitespace-pre-wrap">{turn.text}</p>
              </div>
            ))}
          </div>
        )}

        {isGenerating && (
          <div className="rounded-xl p-3.5 border border-violet-300/60 dark:border-violet-500/30 bg-violet-50/50 dark:bg-violet-950/20 flex items-center gap-3 text-xs text-violet-900 dark:text-violet-200">
            <Loader2 className="w-4 h-4 animate-spin text-violet-600 dark:text-violet-400 shrink-0" />
            <span>{t.synthesizing}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl p-3.5 border border-red-300 dark:border-red-500/30 bg-red-50 dark:bg-red-950/30 flex items-start gap-2.5 text-xs text-red-800 dark:text-red-200"
          >
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Prompt Composer + Image Upload */}
      <div className="p-3.5 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1017] space-y-2.5 shrink-0">
        <ImageAttachmentBar
          images={images}
          onImagesChange={onImagesChange}
          t={t}
          compact
        />

        <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#151923] focus-within:border-violet-500 transition-colors p-2.5">
          <textarea
            ref={textareaRef}
            rows={3}
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              hasExistingHtml
                ? t.promptPlaceholderExisting
                : t.promptPlaceholderNew
            }
            className="w-full resize-none bg-transparent text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none leading-relaxed"
          />
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10 mt-1">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
              {t.promptHint}
            </span>
            <button
              type="button"
              disabled={isGenerating || !prompt.trim()}
              onClick={onSubmit}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-45 disabled:pointer-events-none text-white transition-colors whitespace-nowrap shrink-0"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {t.building}
                </>
              ) : (
                <>
                  <ArrowUp className="w-3.5 h-3.5" />
                  {hasExistingHtml ? t.updatePage : t.buildPage}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
