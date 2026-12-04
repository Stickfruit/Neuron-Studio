export type SupportedLang = "en" | "es" | "fr" | "de" | "pt" | "ja";

export interface LanguageOption {
  code: SupportedLang;
  label: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "pt", label: "Português" },
  { code: "ja", label: "日本語" },
];

export function detectDeviceLanguage(): SupportedLang {
  if (typeof navigator === "undefined") return "en";
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || "en"];

  for (const locale of candidates) {
    const base = locale.toLowerCase().split("-")[0];
    if (
      base === "en" ||
      base === "es" ||
      base === "fr" ||
      base === "de" ||
      base === "pt" ||
      base === "ja"
    ) {
      return base;
    }
  }
  return "en";
}

export interface Translations {
  navBuilder: string;
  navTemplates: string;
  navProjects: string;
  navIntro: string;
  newPage: string;
  modeFriendly: string;
  modeProfessional: string;
  languageLabel: string;
  buildConfig: string;
  modelLabel: string;
  modelLite: string;
  modelFlash: string;
  modelPro: string;
  modelProHint: string;
  styleLabel: string;
  introLabel: string;
  introOn: string;
  introRemoved: string;
  watermarkNotice: string;
  introPacing: string;
  pacingBrief: string;
  pacingStandard: string;
  pacingCinematic: string;
  describeTitle: string;
  describeSubtitle: string;
  starterPromptsLabel: string;
  promptPlaceholderExisting: string;
  promptPlaceholderNew: string;
  promptHint: string;
  buildPage: string;
  updatePage: string;
  building: string;
  synthesizing: string;
  preview: string;
  code: string;
  split: string;
  replayIntro: string;
  watermarkActive: string;
  save: string;
  saved: string;
  copy: string;
  copied: string;
  exportHtml: string;
  readyTitle: string;
  readySubtitle: string;
  uploadImages: string;
  uploadHint: string;
  roleReference: string;
  roleInclude: string;
  removeImage: string;
  friendlyHeroTitle: string;
  friendlyHeroSubtitle: string;
  friendlyQuickGoals: string;
  friendlyStyleToggle: string;
  friendlyFormalToggle: string;
  friendlyStandardToggle: string;
  friendlyIntroToggleLabel: string;
  templatesTitle: string;
  templatesSubtitle: string;
  openInBuilder: string;
  projectsTitle: string;
  projectsSubtitle: string;
  searchProjects: string;
  noProjectsTitle: string;
  noProjectsSubtitle: string;
  openBuilder: string;
  colTitle: string;
  colBranding: string;
  colUpdated: string;
  colActions: string;
  brandingIntro: string;
  brandingWatermark: string;
  introStageTitle: string;
  introStageSubtitle: string;
  replayStage: string;
  testOnLivePage: string;
  skipIntro: string;
  starterPrompts: string[];
  friendlyGoals: Array<{ title: string; prompt: string }>;
}

const EN: Translations = {
  navBuilder: "Builder",
  navTemplates: "Templates",
  navProjects: "Projects",
  navIntro: "Intro Preview",
  newPage: "New Page",
  modeFriendly: "Friendly",
  modeProfessional: "Professional",
  languageLabel: "Language",
  buildConfig: "Build Configuration",
  modelLabel: "Model",
  modelLite: "Neuron Lite",
  modelFlash: "Neuron Flash",
  modelPro: "Neuron Pro · Formal",
  modelProHint: "Formal executive tone, structured typography, and institutional polish.",
  styleLabel: "Visual Style",
  introLabel: "Neuron Intro",
  introOn: "3D Intro Active",
  introRemoved: "Intro Removed (Watermark)",
  watermarkNotice:
    "Removing the intro keeps a permanent, non-removable 'Made By Neuron' watermark on the page.",
  introPacing: "Intro Pacing",
  pacingBrief: "Brief",
  pacingStandard: "Standard",
  pacingCinematic: "Cinematic",
  describeTitle: "Describe a web page to build",
  describeSubtitle:
    "Write a prompt from scratch or iterate on the active page. Upload images as references or embed them directly.",
  starterPromptsLabel: "Starter prompts",
  promptPlaceholderExisting:
    "Ask Neuron Studio to modify this page or build something new...",
  promptPlaceholderNew: "Describe the web page you want to build...",
  promptHint: "Enter to build · Shift+Enter for newline",
  buildPage: "Build Page",
  updatePage: "Update Page",
  building: "Building",
  synthesizing: "Synthesizing layout, styles, and Neuron branding...",
  preview: "Preview",
  code: "Code",
  split: "Split",
  replayIntro: "Replay Intro",
  watermarkActive: "Watermark Active",
  save: "Save",
  saved: "Saved",
  copy: "Copy",
  copied: "Copied",
  exportHtml: "Export HTML",
  readyTitle: "Ready to build a new page",
  readySubtitle:
    "Enter a prompt to generate a complete web page. You can attach images as references or embed them inside the layout.",
  uploadImages: "Attach Images",
  uploadHint: "Add images as design references or embed them directly in your page.",
  roleReference: "Reference",
  roleInclude: "Add to Page",
  removeImage: "Remove image",
  friendlyHeroTitle: "What page would you like to create?",
  friendlyHeroSubtitle:
    "Describe your idea in plain words, optionally add photos, and watch your page come to life.",
  friendlyQuickGoals: "Popular starting ideas",
  friendlyStyleToggle: "Page Tone",
  friendlyFormalToggle: "Neuron Pro (Formal)",
  friendlyStandardToggle: "Neuron Flash (Creative)",
  friendlyIntroToggleLabel: "Opening Intro Animation",
  templatesTitle: "Starter Templates",
  templatesSubtitle:
    "Launch a curated layout in the builder and customize it with prompts or uploaded images.",
  openInBuilder: "Open",
  projectsTitle: "Saved Projects",
  projectsSubtitle:
    "Pages saved from Neuron Studio are stored locally in your browser.",
  searchProjects: "Search projects...",
  noProjectsTitle: "No saved pages yet",
  noProjectsSubtitle:
    "Generate a web page in the Builder or open a starter template and click Save to keep a copy here.",
  openBuilder: "Open Builder",
  colTitle: "Page Title",
  colBranding: "Branding",
  colUpdated: "Last Updated",
  colActions: "Actions",
  brandingIntro: "3D Intro",
  brandingWatermark: "Watermark",
  introStageTitle: "Neuron Introductory Sequence",
  introStageSubtitle:
    "Plays before revealing your page, or keep a permanent watermark if you choose to remove the intro.",
  replayStage: "Replay Stage",
  testOnLivePage: "Test on Live Page",
  skipIntro: "Skip intro",
  starterPrompts: [
    "Build a minimalist architectural lighting store with an interactive wattage & Kelvin preview",
    "Create an executive advisory firm website with case studies and consultation scheduling",
    "Design an editorial vinyl record club page with monthly curation tabs and audio gear specs",
    "Add a structured pricing comparison table and an interactive FAQ section to this page",
  ],
  friendlyGoals: [
    {
      title: "Business & Services",
      prompt:
        "Create a welcoming, trustworthy website for a local consulting and design studio with services, client testimonials, and a booking form.",
    },
    {
      title: "Personal Portfolio",
      prompt:
        "Build a clean personal portfolio showcasing featured projects, an about section, and an interactive contact form.",
    },
    {
      title: "Product Launch",
      prompt:
        "Design a sleek product launch page highlighting key features, technical specs, and a pre-order waitlist.",
    },
    {
      title: "Event or Workshop",
      prompt:
        "Create an inviting event page with schedule tabs, speaker highlights, venue details, and RSVP registration.",
    },
  ],
};

const ES: Translations = {
  navBuilder: "Constructor",
  navTemplates: "Plantillas",
  navProjects: "Proyectos",
  navIntro: "Vista de Intro",
  newPage: "Nueva Página",
  modeFriendly: "Amigable",
  modeProfessional: "Profesional",
  languageLabel: "Idioma",
  buildConfig: "Configuración",
  modelLabel: "Modelo",
  modelLite: "Neuron Lite",
  modelFlash: "Neuron Flash",
  modelPro: "Neuron Pro · Formal",
  modelProHint: "Tono ejecutivo formal, tipografía estructurada y acabado institucional.",
  styleLabel: "Estilo Visual",
  introLabel: "Intro Neuron",
  introOn: "Intro 3D Activa",
  introRemoved: "Intro Eliminada (Marca de agua)",
  watermarkNotice:
    "Al quitar la intro se mantiene una marca de agua permanente y no removible de 'Made By Neuron'.",
  introPacing: "Ritmo de Intro",
  pacingBrief: "Breve",
  pacingStandard: "Estándar",
  pacingCinematic: "Cinemático",
  describeTitle: "Describe la página web a construir",
  describeSubtitle:
    "Escribe una instrucción desde cero o modifica la página actual. Sube imágenes como referencia o agrégalas a la página.",
  starterPromptsLabel: "Ideas iniciales",
  promptPlaceholderExisting:
    "Pide a Neuron Studio modificar esta página o crear una nueva...",
  promptPlaceholderNew: "Describe la página web que deseas crear...",
  promptHint: "Enter para crear · Shift+Enter para salto de línea",
  buildPage: "Crear Página",
  updatePage: "Actualizar Página",
  building: "Creando",
  synthesizing: "Generando diseño, estilos y marca Neuron...",
  preview: "Vista Previa",
  code: "Código",
  split: "Dividido",
  replayIntro: "Repetir Intro",
  watermarkActive: "Marca de agua activa",
  save: "Guardar",
  saved: "Guardado",
  copy: "Copiar",
  copied: "Copiado",
  exportHtml: "Exportar HTML",
  readyTitle: "Listo para crear una nueva página",
  readySubtitle:
    "Escribe tu idea para generar una página completa. Puedes subir imágenes de referencia o incluirlas en el diseño.",
  uploadImages: "Subir Imágenes",
  uploadHint: "Añade imágenes como referencia visual o insértalas en tu página.",
  roleReference: "Referencia",
  roleInclude: "Agregar a página",
  removeImage: "Quitar imagen",
  friendlyHeroTitle: "¿Qué página te gustaría crear hoy?",
  friendlyHeroSubtitle:
    "Describe tu idea con palabras simples, añade fotos si quieres y mira tu página cobrar vida.",
  friendlyQuickGoals: "Ideas populares para empezar",
  friendlyStyleToggle: "Estilo del Modelo",
  friendlyFormalToggle: "Neuron Pro (Formal)",
  friendlyStandardToggle: "Neuron Flash (Creativo)",
  friendlyIntroToggleLabel: "Animación de Intro inicial",
  templatesTitle: "Plantillas Iniciales",
  templatesSubtitle:
    "Abre un diseño preparado en el constructor y personalízalo con tus instrucciones o imágenes.",
  openInBuilder: "Abrir",
  projectsTitle: "Proyectos Guardados",
  projectsSubtitle:
    "Las páginas guardadas en Neuron Studio se almacenan localmente en tu navegador.",
  searchProjects: "Buscar proyectos...",
  noProjectsTitle: "Aún no hay páginas guardadas",
  noProjectsSubtitle:
    "Genera una página web en el Constructor o abre una plantilla y haz clic en Guardar.",
  openBuilder: "Ir al Constructor",
  colTitle: "Título",
  colBranding: "Marca",
  colUpdated: "Última actualización",
  colActions: "Acciones",
  brandingIntro: "Intro 3D",
  brandingWatermark: "Marca de agua",
  introStageTitle: "Secuencia Introductoria Neuron",
  introStageSubtitle:
    "Se reproduce al abrir tu página, o deja una marca de agua permanente si decides quitar la intro.",
  replayStage: "Repetir Escena",
  testOnLivePage: "Probar en Página",
  skipIntro: "Saltar intro",
  starterPrompts: [
    "Crea una tienda minimalista de iluminación arquitectónica con selector interactivo de temperatura Kelvin",
    "Diseña el sitio web de una firma consultora corporativa con casos de éxito y agenda de citas",
    "Crea una página editorial para un club de discos de vinilo con reseñas y fichas técnicas",
    "Añade una tabla comparativa de precios y preguntas frecuentes interactivas a esta página",
  ],
  friendlyGoals: [
    {
      title: "Negocio y Servicios",
      prompt:
        "Crea una página acogedora y confiable para un estudio de servicios profesionales con reseñas y formulario de contacto.",
    },
    {
      title: "Portafolio Personal",
      prompt:
        "Construye un portafolio limpio para mostrar proyectos destacados, biografía y contacto directo.",
    },
    {
      title: "Lanzamiento de Producto",
      prompt:
        "Diseña una página moderna para presentar un nuevo producto con sus ventajas y lista de espera.",
    },
    {
      title: "Evento o Taller",
      prompt:
        "Crea una página atractiva para un evento con agenda por pestañas, ponentes y registro.",
    },
  ],
};

const FR: Translations = {
  ...EN,
  navBuilder: "Éditeur",
  navTemplates: "Modèles",
  navProjects: "Projets",
  navIntro: "Aperçu Intro",
  newPage: "Nouvelle Page",
  modeFriendly: "Simplifié",
  modeProfessional: "Professionnel",
  languageLabel: "Langue",
  buildConfig: "Configuration",
  modelLabel: "Modèle",
  modelPro: "Neuron Pro · Formel",
  modelProHint: "Ton formel et institutionnel, typographie structurée et mise en page rigoureuse.",
  styleLabel: "Style Visuel",
  introLabel: "Intro Neuron",
  introOn: "Intro 3D Active",
  introRemoved: "Intro Retirée (Filigrane)",
  watermarkNotice:
    "La suppression de l'intro conserve un filigrane permanent et non supprimable « Made By Neuron ».",
  introPacing: "Rythme",
  pacingBrief: "Bref",
  pacingStandard: "Standard",
  pacingCinematic: "Cinématique",
  describeTitle: "Décrivez la page web à créer",
  describeSubtitle:
    "Rédigez une instruction ou ajustez la page active. Importez des images comme référence ou contenu.",
  buildPage: "Créer la Page",
  updatePage: "Mettre à jour",
  building: "Création",
  preview: "Aperçu",
  code: "Code",
  split: "Partagé",
  replayIntro: "Rejouer l'Intro",
  watermarkActive: "Filigrane Actif",
  save: "Enregistrer",
  saved: "Enregistré",
  copy: "Copier",
  copied: "Copié",
  exportHtml: "Exporter HTML",
  uploadImages: "Ajouter des Images",
  roleReference: "Référence",
  roleInclude: "Inclure dans la page",
  friendlyHeroTitle: "Quelle page souhaitez-vous créer ?",
  friendlyHeroSubtitle:
    "Décrivez votre projet simplement, ajoutez vos photos et admirez le résultat.",
  friendlyQuickGoals: "Idées populaires",
  friendlyStyleToggle: "Style du modèle",
  friendlyFormalToggle: "Neuron Pro (Formel)",
  friendlyStandardToggle: "Neuron Flash (Créatif)",
  friendlyIntroToggleLabel: "Animation d'ouverture",
  templatesTitle: "Modèles de départ",
  projectsTitle: "Projets enregistrés",
  openBuilder: "Ouvrir l'éditeur",
};

const DE: Translations = {
  ...EN,
  navBuilder: "Editor",
  navTemplates: "Vorlagen",
  navProjects: "Projekte",
  navIntro: "Intro-Vorschau",
  newPage: "Neue Seite",
  modeFriendly: "Einfach",
  modeProfessional: "Professionell",
  languageLabel: "Sprache",
  buildConfig: "Konfiguration",
  modelLabel: "Modell",
  modelPro: "Neuron Pro · Formell",
  modelProHint: "Formeller Executive-Stil, strukturierte Typografie und seriöses Layout.",
  styleLabel: "Visueller Stil",
  introLabel: "Neuron Intro",
  introOn: "3D-Intro Aktiv",
  introRemoved: "Intro Entfernt (Wasserzeichen)",
  watermarkNotice:
    "Beim Entfernen des Intros bleibt ein permanentes, nicht entfernbares „Made By Neuron“-Wasserzeichen sichtbar.",
  introPacing: "Tempo",
  pacingBrief: "Kurz",
  pacingStandard: "Standard",
  pacingCinematic: "Kinoreif",
  describeTitle: "Webseite beschreiben",
  buildPage: "Seite erstellen",
  updatePage: "Aktualisieren",
  building: "Erstelle",
  preview: "Vorschau",
  code: "Code",
  split: "Geteilt",
  replayIntro: "Intro abspielen",
  watermarkActive: "Wasserzeichen aktiv",
  save: "Speichern",
  saved: "Gespeichert",
  copy: "Kopieren",
  copied: "Kopiert",
  exportHtml: "HTML exportieren",
  uploadImages: "Bilder hochladen",
  roleReference: "Referenz",
  roleInclude: "In Seite einfügen",
  friendlyHeroTitle: "Welche Webseite möchten Sie erstellen?",
  friendlyHeroSubtitle:
    "Beschreiben Sie Ihre Idee in einfachen Worten und fügen Sie optional Bilder hinzu.",
  friendlyQuickGoals: "Beliebte Startideen",
  friendlyStyleToggle: "Modellstil",
  friendlyFormalToggle: "Neuron Pro (Formell)",
  friendlyStandardToggle: "Neuron Flash (Kreativ)",
  friendlyIntroToggleLabel: "Eröffnungs-Intro",
  templatesTitle: "Startvorlagen",
  projectsTitle: "Gespeicherte Projekte",
};

const PT: Translations = {
  ...EN,
  navBuilder: "Construtor",
  navTemplates: "Modelos",
  navProjects: "Projetos",
  navIntro: "Prévia da Intro",
  newPage: "Nova Página",
  modeFriendly: "Amigável",
  modeProfessional: "Profissional",
  languageLabel: "Idioma",
  buildConfig: "Configuração",
  modelLabel: "Modelo",
  modelPro: "Neuron Pro · Formal",
  modelProHint: "Tom formal executivo, tipografia estruturada e acabamento institucional.",
  styleLabel: "Estilo Visual",
  introLabel: "Intro Neuron",
  introOn: "Intro 3D Ativa",
  introRemoved: "Intro Removida (Marca d'água)",
  watermarkNotice:
    "Ao remover a intro, uma marca d'água permanente e não removível 'Made By Neuron' permanece na página.",
  introPacing: "Ritmo",
  pacingBrief: "Breve",
  pacingStandard: "Padrão",
  pacingCinematic: "Cinematográfico",
  describeTitle: "Descreva a página web",
  buildPage: "Criar Página",
  updatePage: "Atualizar Página",
  building: "Criando",
  preview: "Prévia",
  code: "Código",
  split: "Dividido",
  replayIntro: "Repetir Intro",
  watermarkActive: "Marca d'água ativa",
  save: "Salvar",
  saved: "Salvo",
  copy: "Copiar",
  copied: "Copiado",
  exportHtml: "Exportar HTML",
  uploadImages: "Enviar Imagens",
  roleReference: "Referência",
  roleInclude: "Adicionar à Página",
  friendlyHeroTitle: "Que página você gostaria de criar?",
  friendlyHeroSubtitle:
    "Descreva sua ideia de forma simples, envie fotos se desejar e veja sua página ganhar vida.",
  friendlyQuickGoals: "Ideias populares",
  friendlyStyleToggle: "Estilo do Modelo",
  friendlyFormalToggle: "Neuron Pro (Formal)",
  friendlyStandardToggle: "Neuron Flash (Criativo)",
  friendlyIntroToggleLabel: "Animação de Abertura",
  templatesTitle: "Modelos Iniciais",
  projectsTitle: "Projetos Salvos",
};

const JA: Translations = {
  ...EN,
  navBuilder: "ビルダー",
  navTemplates: "テンプレート",
  navProjects: "プロジェクト",
  navIntro: "イントロ確認",
  newPage: "新規ページ",
  modeFriendly: "かんたん",
  modeProfessional: "プロフェッショナル",
  languageLabel: "言語",
  buildConfig: "ビルド設定",
  modelLabel: "モデル",
  modelPro: "Neuron Pro · フォーマル",
  modelProHint: "重厚で信頼感のあるフォーマルな企業・機関向けデザインを生成します。",
  styleLabel: "ビジュアルスタイル",
  introLabel: "Neuron イントロ",
  introOn: "3Dイントロ有効",
  introRemoved: "イントロ削除（透かし表示）",
  watermarkNotice:
    "イントロを削除すると、削除不可の「Made By Neuron」ウォーターマークが常時表示されます。",
  introPacing: "再生時間",
  pacingBrief: "短め",
  pacingStandard: "標準",
  pacingCinematic: "シネマティック",
  describeTitle: "作成したいWebページを説明",
  buildPage: "ページを作成",
  updatePage: "ページを更新",
  building: "作成中",
  preview: "プレビュー",
  code: "コード",
  split: "分割表示",
  replayIntro: "イントロ再生",
  watermarkActive: "透かし表示中",
  save: "保存",
  saved: "保存済み",
  copy: "コピー",
  copied: "コピー完了",
  exportHtml: "HTMLを書き出し",
  uploadImages: "画像をアップロード",
  roleReference: "デザイン参考",
  roleInclude: "ページに追加",
  friendlyHeroTitle: "どのようなページを作りますか？",
  friendlyHeroSubtitle:
    "作りたい内容を自然な言葉で入力し、必要に応じて画像を追加してください。",
  friendlyQuickGoals: "人気のテンプレートアイデア",
  friendlyStyleToggle: "モデルスタイル",
  friendlyFormalToggle: "Neuron Pro（フォーマル）",
  friendlyStandardToggle: "Neuron Flash（標準）",
  friendlyIntroToggleLabel: "オープニングアニメーション",
  templatesTitle: "スターターテンプレート",
  projectsTitle: "保存されたプロジェクト",
};

export const TRANSLATIONS: Record<SupportedLang, Translations> = {
  en: EN,
  es: ES,
  fr: FR,
  de: DE,
  pt: PT,
  ja: JA,
};
