import { useEffect, useMemo, useState } from "react";
import { StudioHeader, StudioTab } from "./components/StudioHeader";
import { ChatTurn, PromptSidebar } from "./components/PromptSidebar";
import { WorkspaceViewport } from "./components/WorkspaceViewport";
import { TemplatesView } from "./components/TemplatesView";
import { ProjectsView, SavedProject } from "./components/ProjectsView";
import { NeuronIntroStage } from "./components/NeuronIntroStage";
import { FriendlyStudioView } from "./components/FriendlyStudioView";
import { STARTER_TEMPLATES, StarterTemplate } from "./data/starterTemplates";
import {
  INTRO_DURATION_MS,
  IntroSpeed,
  UploadedImageItem,
  embedUploadedImages,
  getLogoDataUrl,
  injectNeuronIntro,
  stripNeuronIntro,
} from "./lib/neuronIntroInjector";
import {
  SupportedLang,
  TRANSLATIONS,
  detectDeviceLanguage,
} from "./i18n/translations";

const STORAGE_KEY = "neuron_studio_projects_v1";
const LANG_STORAGE_KEY = "neuron_studio_language_v1";
const MODE_STORAGE_KEY = "neuron_studio_mode_v1";

type WorkspaceMode = "friendly" | "professional";

function loadSavedProjects(): SavedProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLanguage(): SupportedLang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (
      saved === "en" ||
      saved === "es" ||
      saved === "fr" ||
      saved === "de" ||
      saved === "pt" ||
      saved === "ja"
    ) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return detectDeviceLanguage();
}

function loadInitialMode(): WorkspaceMode {
  try {
    const saved = localStorage.getItem(MODE_STORAGE_KEY);
    if (saved === "friendly" || saved === "professional") {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return "professional";
}

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("builder");
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>(() =>
    loadInitialMode()
  );
  const [language, setLanguage] = useState<SupportedLang>(() =>
    loadInitialLanguage()
  );
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(true);

  const [projectId, setProjectId] = useState<string>(STARTER_TEMPLATES[0].id);
  const [pageTitle, setPageTitle] = useState<string>(
    STARTER_TEMPLATES[0].title
  );
  const [rawHtml, setRawHtml] = useState<string>(STARTER_TEMPLATES[0].html);
  const [introEnabled, setIntroEnabled] = useState<boolean>(true);
  const [introSpeed, setIntroSpeed] = useState<IntroSpeed>("standard");
  const [replayKey, setReplayKey] = useState<number>(1);
  const [skipPreviewIntro, setSkipPreviewIntro] = useState<boolean>(false);

  const [prompt, setPrompt] = useState<string>("");
  const [selectedModel, setSelectedModel] =
    useState<string>("gemini-4-hydrogen");
  const [stylePreset, setStylePreset] = useState<string>("Auto");
  const [uploadedImages, setUploadedImages] = useState<UploadedImageItem[]>([]);
  const [history, setHistory] = useState<ChatTurn[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [savedProjects, setSavedProjects] = useState<SavedProject[]>(() =>
    loadSavedProjects()
  );
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkTheme) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProjects));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedProjects]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(MODE_STORAGE_KEY, workspaceMode);
    } catch {
      // Ignore storage errors
    }
  }, [workspaceMode]);

  const exportableHtml = useMemo(() => {
    if (!rawHtml.trim()) return "";
    return injectNeuronIntro(
      rawHtml,
      INTRO_DURATION_MS[introSpeed],
      undefined,
      introEnabled,
      t.skipIntro
    );
  }, [rawHtml, introSpeed, introEnabled, t.skipIntro]);

  const previewHtml = useMemo(() => {
    if (!rawHtml.trim()) return "";
    return injectNeuronIntro(
      rawHtml,
      INTRO_DURATION_MS[introSpeed],
      undefined,
      introEnabled,
      t.skipIntro,
      `rk_${replayKey}`,
      skipPreviewIntro
    );
  }, [rawHtml, introSpeed, introEnabled, t.skipIntro, replayKey, skipPreviewIntro]);

  const triggerReplay = () => {
    setSkipPreviewIntro(false);
    setReplayKey((k) => k + 1);
  };

  const handleNewPage = () => {
    setProjectId(`page-${Date.now()}`);
    setPageTitle("Untitled Page");
    setRawHtml("");
    setHistory([]);
    setError(null);
    setPrompt("");
    setUploadedImages([]);
    setJustSaved(false);
    setSkipPreviewIntro(false);
    setActiveTab("builder");
  };

  const handleGenerate = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || isGenerating) return;

    const hadExistingPage = rawHtml.trim().length > 0;
    setError(null);
    setIsGenerating(true);

    const timeLabel = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: timeLabel,
    };

    const nextHistory = [...history, userTurn];
    setHistory(nextHistory);
    setPrompt("");

    try {
      const response = await fetch("/api/generate-page", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          currentHtml: hadExistingPage ? stripNeuronIntro(rawHtml) : undefined,
          model: selectedModel,
          stylePreset,
          language,
          images: uploadedImages.map((img) => ({
            name: img.name,
            mimeType: img.mimeType,
            dataUrl: img.dataUrl,
            role: img.role,
          })),
          history: nextHistory.map((h) => ({ role: h.role, text: h.text })),
        }),
      });

      const rawResponseText = await response.text();
      let data: {
        error?: string;
        html?: string;
        title?: string;
        summary?: string;
      } = {};
      if (rawResponseText) {
        try {
          data = JSON.parse(rawResponseText);
        } catch {
          if (response.status === 404) {
            throw new Error(
              "API endpoint /api/generate-page returned 404. Ensure the /api serverless functions are deployed."
            );
          }
          if (response.status === 413) {
            throw new Error(
              "Uploaded images are too large for a single request. Please use smaller or fewer images."
            );
          }
          throw new Error(
            `Server returned an unexpected response (${response.status}). Check that GEMINI_API_KEY is set in your Environment Variables.`
          );
        }
      }

      if (!response.ok) {
        throw new Error(
          data?.error || `Failed to generate web page (${response.status}).`
        );
      }

      let cleanGenerated = stripNeuronIntro(String(data.html || ""));
      cleanGenerated = embedUploadedImages(cleanGenerated, uploadedImages);

      setRawHtml(cleanGenerated);
      if (data.title) {
        setPageTitle(String(data.title));
      }
      setJustSaved(false);
      if (hadExistingPage) {
        setSkipPreviewIntro(true);
      } else {
        setSkipPreviewIntro(false);
        setReplayKey((k) => k + 1);
      }

      const brandingNote = introEnabled
        ? t.brandingIntro
        : t.brandingWatermark;

      const studioTurn: ChatTurn = {
        id: `s-${Date.now()}`,
        role: "studio",
        text: `${String(data.summary || "")} (${brandingNote})`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setHistory((prev) => [...prev, studioTurn]);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to generate web page.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveProject = () => {
    if (!rawHtml.trim()) return;
    const entry: SavedProject = {
      id: projectId,
      title: pageTitle.trim() || "Untitled Page",
      html: stripNeuronIntro(rawHtml),
      introSpeed,
      introEnabled,
      updatedAt: new Date().toISOString(),
    };
    setSavedProjects((prev) => {
      const exists = prev.some((p) => p.id === entry.id);
      if (exists) {
        return prev.map((p) => (p.id === entry.id ? entry : p));
      }
      return [entry, ...prev];
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const downloadHtmlDocument = async (
    targetTitle: string,
    targetRawHtml: string,
    targetSpeed: IntroSpeed,
    targetIntroEnabled: boolean
  ) => {
    if (!targetRawHtml.trim()) return;
    const dataUrl = await getLogoDataUrl();
    const standalone = injectNeuronIntro(
      targetRawHtml,
      INTRO_DURATION_MS[targetSpeed],
      dataUrl,
      targetIntroEnabled,
      t.skipIntro
    );
    const blob = new Blob([standalone], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const slug = (targetTitle || "neuron-page")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    link.href = url;
    link.download = `${slug || "neuron-page"}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSelectTemplate = (template: StarterTemplate) => {
    setProjectId(`${template.id}-${Date.now()}`);
    setPageTitle(template.title);
    setRawHtml(template.html);
    setHistory([]);
    setError(null);
    setJustSaved(false);
    setSkipPreviewIntro(false);
    setActiveTab("builder");
    setReplayKey((k) => k + 1);
  };

  const handleOpenSavedProject = (project: SavedProject) => {
    setProjectId(project.id);
    setPageTitle(project.title);
    setRawHtml(project.html);
    setIntroSpeed(project.introSpeed);
    setIntroEnabled(project.introEnabled !== false);
    setHistory([]);
    setError(null);
    setJustSaved(true);
    setSkipPreviewIntro(false);
    setActiveTab("builder");
    setReplayKey((k) => k + 1);
  };

  const handleDeleteSavedProject = (id: string) => {
    setSavedProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-white dark:bg-[#0B0D12] text-slate-900 dark:text-slate-100">
      <StudioHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNewPage={handleNewPage}
        t={t}
      />

      {/* Mobile Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="sm:hidden flex items-center justify-around border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#10131C] px-2 py-1.5 shrink-0"
      >
        {(
          [
            ["builder", t.navBuilder],
            ["templates", t.navTemplates],
            ["projects", t.navProjects],
            ["intro", t.navIntro],
          ] as Array<[StudioTab, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap ${
              activeTab === id
                ? "bg-violet-600 text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {activeTab === "builder" &&
        (workspaceMode === "friendly" ? (
          <FriendlyStudioView
            t={t}
            language={language}
            onLanguageChange={setLanguage}
            onSwitchToProfessional={() => setWorkspaceMode("professional")}
            prompt={prompt}
            onPromptChange={setPrompt}
            onSubmit={handleGenerate}
            isGenerating={isGenerating}
            error={error}
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
            introEnabled={introEnabled}
            onIntroEnabledChange={(enabled) => {
              setIntroEnabled(enabled);
              setReplayKey((k) => k + 1);
            }}
            images={uploadedImages}
            onImagesChange={setUploadedImages}
            title={pageTitle}
            onTitleChange={setPageTitle}
            rawHtml={rawHtml}
            injectedHtml={previewHtml}
            replayKey={replayKey}
            onReplayIntro={triggerReplay}
            onSaveProject={handleSaveProject}
            isSaved={justSaved}
            onDownloadHtml={() =>
              downloadHtmlDocument(pageTitle, rawHtml, introSpeed, introEnabled)
            }
            isDarkTheme={isDarkTheme}
            onToggleTheme={() => setIsDarkTheme((d) => !d)}
          />
        ) : (
          <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
            <PromptSidebar
              t={t}
              language={language}
              onLanguageChange={setLanguage}
              onSwitchToFriendly={() => setWorkspaceMode("friendly")}
              prompt={prompt}
              onPromptChange={setPrompt}
              onSubmit={handleGenerate}
              isGenerating={isGenerating}
              error={error}
              history={history}
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
              stylePreset={stylePreset}
              onStylePresetChange={setStylePreset}
              introEnabled={introEnabled}
              onIntroEnabledChange={(enabled) => {
                setIntroEnabled(enabled);
                setSkipPreviewIntro(false);
                setReplayKey((k) => k + 1);
              }}
              introSpeed={introSpeed}
              onIntroSpeedChange={(next) => {
                setIntroSpeed(next);
                setSkipPreviewIntro(false);
                setReplayKey((k) => k + 1);
              }}
              images={uploadedImages}
              onImagesChange={setUploadedImages}
              hasExistingHtml={rawHtml.trim().length > 0}
            />

            <WorkspaceViewport
              t={t}
              title={pageTitle}
              onTitleChange={setPageTitle}
              rawHtml={rawHtml}
              previewHtml={previewHtml}
              injectedHtml={exportableHtml}
              introEnabled={introEnabled}
              replayKey={replayKey}
              onReplayIntro={triggerReplay}
              onSaveProject={handleSaveProject}
              isSaved={justSaved}
              onDownloadHtml={() =>
                downloadHtmlDocument(
                  pageTitle,
                  rawHtml,
                  introSpeed,
                  introEnabled
                )
              }
              isDarkTheme={isDarkTheme}
              onToggleTheme={() => setIsDarkTheme((d) => !d)}
              isGenerating={isGenerating}
            />
          </main>
        ))}

      {activeTab === "templates" && (
        <TemplatesView t={t} onSelectTemplate={handleSelectTemplate} />
      )}

      {activeTab === "projects" && (
        <ProjectsView
          t={t}
          projects={savedProjects}
          onOpenProject={handleOpenSavedProject}
          onDeleteProject={handleDeleteSavedProject}
          onDownloadProject={(proj) =>
            downloadHtmlDocument(
              proj.title,
              proj.html,
              proj.introSpeed,
              proj.introEnabled !== false
            )
          }
          onCreateNew={() => setActiveTab("builder")}
        />
      )}

      {activeTab === "intro" && (
        <NeuronIntroStage
          t={t}
          speed={introSpeed}
          onSpeedChange={setIntroSpeed}
          onReplayInPage={() => {
            setIntroEnabled(true);
            setSkipPreviewIntro(false);
            setActiveTab("builder");
            setReplayKey((k) => k + 1);
          }}
        />
      )}
    </div>
  );
}
