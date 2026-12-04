import { useState } from "react";
import { ArrowUpRight, Download, Search, Trash2 } from "lucide-react";
import { IntroSpeed } from "../lib/neuronIntroInjector";
import { Translations } from "../i18n/translations";

export interface SavedProject {
  id: string;
  title: string;
  html: string;
  introSpeed: IntroSpeed;
  introEnabled?: boolean;
  updatedAt: string;
}

interface ProjectsViewProps {
  t: Translations;
  projects: SavedProject[];
  onOpenProject: (project: SavedProject) => void;
  onDeleteProject: (id: string) => void;
  onDownloadProject: (project: SavedProject) => void;
  onCreateNew: () => void;
}

export function ProjectsView({
  t,
  projects,
  onOpenProject,
  onDeleteProject,
  onDownloadProject,
  onCreateNew,
}: ProjectsViewProps) {
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-[#0B0D12] p-6 lg:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.projectsTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t.projectsSubtitle}
            </p>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchProjects}
              className="pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121622] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 w-56"
            />
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121622] p-12 text-center space-y-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.noProjectsTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              {t.noProjectsSubtitle}
            </p>
            <button
              type="button"
              onClick={onCreateNew}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors"
            >
              {t.openBuilder}
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121622] p-10 text-center text-xs text-slate-500 dark:text-slate-400">
            No results for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121622] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">{t.colTitle}</th>
                  <th className="py-3 px-4">{t.colBranding}</th>
                  <th className="py-3 px-4">{t.colUpdated}</th>
                  <th className="py-3 px-4 text-right">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-sm">
                {filtered.map((project) => {
                  const hasIntro = project.introEnabled !== false;
                  return (
                    <tr
                      key={project.id}
                      className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-slate-100">
                        {project.title}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400">
                        {hasIntro ? t.brandingIntro : t.brandingWatermark}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                        {new Date(project.updatedAt).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                          >
                            {t.openInBuilder}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title={t.exportHtml}
                            aria-label={`${t.exportHtml} ${project.title}`}
                            onClick={() => onDownloadProject(project)}
                            className="p-1.5 rounded-md border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Delete"
                            aria-label={`Delete ${project.title}`}
                            onClick={() => onDeleteProject(project.id)}
                            className="p-1.5 rounded-md border border-slate-200 dark:border-white/10 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
