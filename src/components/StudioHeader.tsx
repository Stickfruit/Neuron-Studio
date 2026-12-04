import { Plus } from "lucide-react";
import { NEURON_LOGO_PATH } from "../lib/neuronIntroInjector";
import { Translations } from "../i18n/translations";

export type StudioTab = "builder" | "templates" | "projects" | "intro";

interface StudioHeaderProps {
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  onNewPage: () => void;
  t: Translations;
}

export function StudioHeader({
  activeTab,
  onTabChange,
  onNewPage,
  t,
}: StudioHeaderProps) {
  const navItems: Array<{ id: StudioTab; label: string }> = [
    { id: "builder", label: t.navBuilder },
    { id: "templates", label: t.navTemplates },
    { id: "projects", label: t.navProjects },
    { id: "intro", label: t.navIntro },
  ];

  return (
    <header className="h-14 px-6 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1017] flex items-center justify-between gap-8 shrink-0">
      {/* Zone 1: Brand Wordmark */}
      <button
        type="button"
        onClick={() => onTabChange("builder")}
        className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-violet-500 rounded-md"
      >
        <img
          src={NEURON_LOGO_PATH}
          alt="Neuron Studio"
          referrerPolicy="no-referrer"
          className="w-7 h-7 rounded-full object-cover border border-violet-400/30 bg-[#090812] shrink-0"
        />
        <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0">
          Neuron Studio
        </span>
      </button>

      {/* Zone 2: Single-line Navigation Links */}
      <nav aria-label="Primary" className="hidden sm:flex items-center gap-6">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-violet-500 ${
                isActive
                  ? "text-slate-950 dark:text-white"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-violet-600 dark:bg-violet-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Single Primary Action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onNewPage}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
        >
          <Plus className="w-3.5 h-3.5" />
          {t.newPage}
        </button>
      </div>
    </header>
  );
}
