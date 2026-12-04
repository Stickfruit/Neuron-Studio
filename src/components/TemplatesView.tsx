import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { STARTER_TEMPLATES, StarterTemplate } from "../data/starterTemplates";
import { Translations } from "../i18n/translations";

interface TemplatesViewProps {
  t: Translations;
  onSelectTemplate: (template: StarterTemplate) => void;
}

export function TemplatesView({ t, onSelectTemplate }: TemplatesViewProps) {
  const [filter, setFilter] = useState<string>("All");
  const categories = [
    "All",
    ...Array.from(new Set(STARTER_TEMPLATES.map((tpl) => tpl.category))),
  ];

  const filtered =
    filter === "All"
      ? STARTER_TEMPLATES
      : STARTER_TEMPLATES.filter((tpl) => tpl.category === filter);

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-[#0B0D12] p-6 lg:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.templatesTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.templatesSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((tpl) => (
            <div
              key={tpl.id}
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121622] overflow-hidden flex flex-col justify-between"
            >
              <div className="h-52 border-b border-slate-200 dark:border-white/10 bg-[#0d1018] relative overflow-hidden">
                <iframe
                  title={`${tpl.title} preview`}
                  srcDoc={tpl.html}
                  sandbox=""
                  tabIndex={-1}
                  className="w-[1280px] h-[800px] origin-top-left scale-[0.38] pointer-events-none border-0 bg-white"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{tpl.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.brandingIntro}</span>
                  </div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    {tpl.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTemplate(tpl)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {t.openInBuilder}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
