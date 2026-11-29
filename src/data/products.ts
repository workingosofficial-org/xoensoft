/**
 * Central XOENSOFT catalog. Product cards, product pages, download pages and
 * platform availability are all generated from this file.
 * A build only shows a download button when `downloadUrl` is set and
 * availability is "available". Web app URLs come from VITE_XS_*_URL env vars.
 */
export type Platform = "windows" | "macos" | "linux" | "android" | "web";
export type Availability = "available" | "coming-soon";
export type ProductStatus = "available" | "beta" | "in-development";

export interface PlatformBuild {
  platform: Platform;
  packageType: string;
  downloadUrl?: string | undefined;
  fileSize?: string | undefined;
  minimumRequirements: string;
  availability: Availability;
}
export interface Release {
  version: string;
  releaseDate?: string | undefined;
  releaseNotes: string[];
  status: "stable" | "preview" | "planned";
  builds: PlatformBuild[];
}
export interface Feature {
  title: string;
  body: string;
  icon?: FeatureIcon | undefined;
}
export type FeatureIcon =
  | "video"
  | "zap"
  | "shield"
  | "screen"
  | "pen"
  | "chat"
  | "users"
  | "crown"
  | "penline"
  | "folder"
  | "file"
  | "download"
  | "building"
  | "save"
  | "lock"
  | "grid"
  | "sigma"
  | "chart"
  | "search"
  | "sparkles"
  | "slides"
  | "palette"
  | "monitor"
  | "play"
  | "share";
export interface Product {
  slug: string;
  name: string;
  short: string;
  domain: string;
  category: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  webAppUrl?: string | undefined;
  openLabel: string;
  preview: "code" | "ai" | "meet" | "sheets" | "writer" | "slides" | "one";
  sections: Feature[];
  useCases: string[];
  release: Release;
  /** Optional richer product-page content (used by launched products). */
  heroHeadline?: string | undefined;
  heroDescription?: string | undefined;
  launchLabel?: string | undefined;
  howItWorks?: Feature[] | undefined;
  screenshot?:
    "room" | "landing" | "writer-editor" | "sheet-editor" | "presentation-editor" | undefined;
  logo?: "mark" | "wordmark" | undefined;
  finalCta?: { heading: string; body: string } | undefined;
}

const env = import.meta.env as Record<string, string | undefined>;

const WIN = "Windows 10 (64-bit) or later";
const MAC = "macOS 12 Monterey or later · Apple silicon & Intel";
const LNX = "Ubuntu 22.04+, Fedora 38+, Debian 12+";
const AND = "Android 9.0 (API 28) or later";

function planned(platforms: Platform[]): PlatformBuild[] {
  const map: Record<Platform, PlatformBuild> = {
    windows: {
      platform: "windows",
      packageType: ".exe installer",
      minimumRequirements: WIN,
      availability: "coming-soon",
    },
    macos: {
      platform: "macos",
      packageType: ".dmg",
      minimumRequirements: MAC,
      availability: "coming-soon",
    },
    linux: {
      platform: "linux",
      packageType: ".deb · .rpm · AppImage",
      minimumRequirements: LNX,
      availability: "coming-soon",
    },
    android: {
      platform: "android",
      packageType: ".apk",
      minimumRequirements: AND,
      availability: "coming-soon",
    },
    web: {
      platform: "web",
      packageType: "Web application",
      minimumRequirements: "Latest Chrome, Edge, Firefox or Safari",
      availability: "coming-soon",
    },
  };
  return platforms.map((p) => map[p]);
}

function withWeb(builds: PlatformBuild[], url?: string): PlatformBuild[] {
  return builds.map((b) =>
    b.platform === "web" && url ? { ...b, availability: "available", downloadUrl: url } : b,
  );
}

const oneUrl = env["VITE_XS_ONE_URL"] || "/one";
// Official production deployment of the XS Meet web application.
const meetUrl = env["VITE_XS_MEET_URL"] || "https://xsmeet-xoensoft-official.pages.dev";
// Official production deployment of the XS Writer web application.
const writerUrl = env["VITE_XS_WRITER_URL"] || "https://xs-writer-xoensoft-official.pages.dev";
// Official production deployment of the XS Sheet web application.
const sheetUrl = env["VITE_XS_SHEETS_URL"] || "https://xs-sheet-xoensoft-official.pages.dev";
// Official production deployment of the XS Presentation web application.
const presUrl =
  env["VITE_XS_PRESENTATION_URL"] || "https://xs-presentation-xoensoft-official.pages.dev";

export const products: Product[] = [
  {
    slug: "xs-codedesk",
    name: "XS CodeDesk",
    short: "CodeDesk",
    domain: "Development",
    category: "Developer workspace",
    tagline: "The workspace where serious code gets written.",
    description:
      "A modern development environment with a fast editor, integrated terminal, source control and project tooling in one calm workspace.",
    status: "in-development",
    webAppUrl: env["VITE_XS_CODEDESK_URL"],
    openLabel: "Open CodeDesk",
    preview: "code",
    sections: [
      {
        title: "Development workspace",
        body: "Split editors, a file explorer and an integrated terminal arranged around how you actually work.",
      },
      {
        title: "Developer productivity",
        body: "Command palette, multi-cursor editing and keyboard-first navigation keep your hands on the keys.",
      },
      {
        title: "Code management",
        body: "Built-in source control with diffs, branches and staged changes visible at a glance.",
      },
      {
        title: "Development tools",
        body: "Language-aware syntax highlighting, search across projects and task runners.",
      },
    ],
    useCases: ["Full-stack web projects", "Scripting and automation", "Teaching and code review"],
    release: {
      version: "0.9.0",
      status: "planned",
      releaseNotes: [
        "Editor core and file explorer",
        "Integrated terminal",
        "Source control panel",
      ],
      builds: planned(["windows", "macos", "linux", "web"]),
    },
  },
  {
    slug: "xs-overmind",
    name: "XS OverMind AI",
    short: "OverMind",
    domain: "Intelligence",
    category: "AI assistant",
    tagline: "The intelligence layer of the ecosystem.",
    description:
      "An AI assistant for conversations, knowledge and documents — built to help you think, write and decide faster.",
    status: "in-development",
    webAppUrl: env["VITE_XS_OVERMIND_URL"],
    openLabel: "Open OverMind",
    preview: "ai",
    sections: [
      {
        title: "Intelligent conversations",
        body: "Ask, refine and follow up in natural language with context that carries through.",
      },
      {
        title: "Knowledge assistance",
        body: "Get clear explanations, summaries and structured answers to complex questions.",
      },
      {
        title: "Document understanding",
        body: "Bring in reports and notes, and ask questions directly about their content.",
      },
      {
        title: "Productivity workflows",
        body: "Draft emails, outline plans and turn rough notes into finished work.",
      },
    ],
    useCases: ["Research and summaries", "Drafting and editing", "Planning and brainstorming"],
    release: {
      version: "0.5.0",
      status: "planned",
      releaseNotes: ["Conversation workspace", "Document Q&A", "Saved threads"],
      builds: planned(["windows", "macos", "android", "web"]),
    },
  },
  {
    slug: "xs-meet",
    name: "XS Meet",
    short: "Meet",
    domain: "Communication",
    category: "Online meetings & collaboration",
    tagline: "Meet. Connect. Collaborate.",
    description:
      "XS Meet is a modern online meeting and real-time collaboration platform designed to make virtual communication simple, seamless, and reliable.",
    status: "available",
    webAppUrl: meetUrl,
    openLabel: "Launch XS Meet",
    launchLabel: "Launch XS Meet",
    preview: "meet",
    heroHeadline: "Meet. Connect. Collaborate.",
    heroDescription:
      "Experience seamless online meetings with real-time video, audio, screen sharing, and interactive collaboration — all in one platform.",
    screenshot: "room",
    logo: "wordmark",
    finalCta: {
      heading: "Ready to connect with XS Meet?",
      body: "Start your next meeting with XOENSOFT's online meeting platform.",
    },
    sections: [
      {
        title: "HD Audio & Video Meetings",
        body: "Crystal-clear video and audio so every call feels like you're in the same room.",
        icon: "video",
      },
      {
        title: "Instant Meeting Creation",
        body: "Start a meeting in seconds or join instantly with a shared link — no scheduling required.",
        icon: "zap",
      },
      {
        title: "Secure Waiting Room",
        body: "Control who enters your meeting with an admission lobby and host-approved entry.",
        icon: "shield",
      },
      {
        title: "Screen Sharing",
        body: "Share your screen, window or tab to walk everyone through exactly what matters.",
        icon: "screen",
      },
      {
        title: "Interactive Whiteboard",
        body: "Sketch, annotate and brainstorm together on a shared canvas during live sessions.",
        icon: "pen",
      },
      {
        title: "Real-Time Meeting Chat",
        body: "Keep the conversation going with in-meeting chat — questions, links and quick replies.",
        icon: "chat",
      },
      {
        title: "Participant Management",
        body: "See who is in the room, mute or remove participants, and keep sessions organised.",
        icon: "users",
      },
      {
        title: "Host & Co-host Controls",
        body: "Full control over admission, sharing and moderation — with co-hosts for larger teams.",
        icon: "crown",
      },
    ],
    useCases: [
      "Team stand-ups and daily syncs",
      "Client calls and demos",
      "Remote workshops and training",
      "Interviews and all-hands meetings",
    ],
    howItWorks: [
      {
        title: "Create or Join",
        body: "Start an instant meeting or join using a meeting link.",
      },
      {
        title: "Connect",
        body: "Communicate through live audio and video with every participant.",
      },
      {
        title: "Collaborate",
        body: "Share your screen, use the whiteboard, and interact through chat.",
      },
    ],
    release: {
      version: "1.0.0",
      releaseDate: "November 2026",
      status: "stable",
      releaseNotes: [
        "HD audio and video meetings",
        "Screen sharing and interactive whiteboard",
        "Meeting chat and participant management",
        "Secure waiting room with host controls",
        "Meeting history",
      ],
      builds: withWeb(planned(["web", "windows", "macos", "linux", "android"]), meetUrl),
    },
  },
  {
    slug: "xs-sheets",
    name: "XS Sheet",
    short: "Sheet",
    domain: "Data",
    category: "Spreadsheets & data",
    tagline: "Organise data. Run calculations. Share insights.",
    description:
      "A powerful spreadsheet and data workspace for organising, editing, and collaborating on information — with formulas, charts, export and an AI assistant built in.",
    status: "available",
    webAppUrl: sheetUrl,
    openLabel: "Open XS Sheet",
    launchLabel: "Open XS Sheet",
    preview: "sheets",
    heroHeadline: "Organise data. Run calculations. Share insights.",
    heroDescription:
      "XS Sheet is a powerful spreadsheet and data workspace for organising, editing, and collaborating on information — formulas, charts, exports and an AI assistant in one place.",
    screenshot: "sheet-editor",
    finalCta: {
      heading: "Ready to work with XS Sheet?",
      body: "Open the spreadsheet workspace and start organising your data.",
    },
    sections: [
      {
        title: "Spreadsheet Grid & Worksheets",
        body: "A fast grid with multiple worksheets, frozen rows, merged cells and precise formatting.",
        icon: "grid",
      },
      {
        title: "Formulas & Calculations",
        body: "A formula bar with familiar functions for sums, lookups, dates and text.",
        icon: "sigma",
      },
      {
        title: "Charts & Visualisations",
        body: "Turn any range into a clean chart that updates with your data.",
        icon: "chart",
      },
      {
        title: "CSV, Excel & PDF Export",
        body: "Export your data as CSV, Excel (.xlsx) or a PDF report.",
        icon: "download",
      },
      {
        title: "Collaboration & Roles",
        body: "Share spreadsheets and control access with collaborator roles.",
        icon: "users",
      },
      {
        title: "Find in Sheet",
        body: "Search across cells instantly to locate the data you need.",
        icon: "search",
      },
      {
        title: "AI Assistant",
        body: "Ask for a formula, report or cleanup and let the assistant do the work.",
        icon: "sparkles",
      },
    ],
    useCases: ["Budgets and forecasts", "Inventory tracking", "Reporting", "Data analysis"],
    release: {
      version: "1.0.0",
      releaseDate: "November 2026",
      status: "stable",
      releaseNotes: [
        "Spreadsheet grid with multiple worksheets",
        "Formulas, charts and find-in-sheet",
        "CSV, Excel and PDF export",
        "Collaboration with roles",
        "AI assistant for formulas and reports",
      ],
      builds: withWeb(planned(["windows", "macos", "linux", "android"]), sheetUrl),
    },
  },
  {
    slug: "xs-writer",
    name: "XS Writer",
    short: "Writer",
    domain: "Productivity & Document Creation",
    category: "Document creation & editing",
    tagline: "Create. Edit. Organize. Collaborate.",
    description:
      "XS Writer is a professional document creation and editing platform by XOENSOFT, featuring rich-text editing, document organization, collaboration, DOCX compatibility and multiple export formats.",
    status: "available",
    webAppUrl: writerUrl,
    openLabel: "Launch XS Writer",
    launchLabel: "Launch XS Writer",
    preview: "writer",
    heroHeadline: "Create. Edit. Organize. Collaborate.",
    heroDescription:
      "XS Writer is a professional document creation and editing platform designed to simplify document workflows. Create and format documents, organize files, collaborate with authorized users and export your work into multiple formats.",
    screenshot: "writer-editor",
    finalCta: {
      heading: "Ready to write with XS Writer?",
      body: "Start creating professional documents with XOENSOFT's document platform.",
    },
    sections: [
      {
        title: "Professional Rich-Text Editor",
        body: "Format text, headings, lists and more in a clean, focused writing surface.",
        icon: "penline",
      },
      {
        title: "Document Organization and Folders",
        body: "Keep every document structured with folders and an organised workspace.",
        icon: "folder",
      },
      {
        title: "DOCX Import and Export",
        body: "Open and save industry-standard DOCX files without losing your work.",
        icon: "file",
      },
      {
        title: "PDF, HTML, Markdown and TXT Export",
        body: "Export your documents into the formats you need — PDF, HTML, Markdown and plain text.",
        icon: "download",
      },
      {
        title: "Personal and Organization Workspaces",
        body: "Work in a personal space or collaborate inside a shared organization workspace.",
        icon: "building",
      },
      {
        title: "Autosave and Document Recovery",
        body: "Your work saves automatically, with recovery to protect against lost changes.",
        icon: "save",
      },
      {
        title: "Secure Document Access",
        body: "Documents stay protected behind XOENSOFT authentication and access controls.",
        icon: "lock",
      },
      {
        title: "Collaboration Features",
        body: "Share and work on documents with authorized users in real time.",
        icon: "users",
      },
    ],
    useCases: [
      "Reports and proposals",
      "Contracts and letters",
      "Team documentation",
      "Long-form writing",
    ],
    release: {
      version: "1.0.0",
      releaseDate: "November 2026",
      status: "stable",
      releaseNotes: [
        "Rich-text document editor",
        "Document organization with folders",
        "DOCX, PDF, HTML, Markdown and TXT export",
        "Personal and organization workspaces",
        "Autosave with document recovery",
      ],
      builds: withWeb(planned(["windows", "macos", "linux", "android"]), writerUrl),
    },
  },
  {
    slug: "xs-presentation",
    name: "XS Presentation",
    short: "Presentation",
    domain: "Creativity",
    category: "Presentations & slides",
    tagline: "Ideas, presented with presence.",
    description:
      "Create refined slides with professional layouts, an AI assistant, transitions and a distraction-free presenter mode — then export or share your deck.",
    status: "available",
    webAppUrl: presUrl,
    openLabel: "Open Web Application",
    launchLabel: "Open Web Application",
    preview: "slides",
    heroHeadline: "Ideas, presented with presence.",
    heroDescription:
      "Create refined slides with professional layouts, an AI presentation assistant, transitions and presenter mode — then export or share your deck.",
    screenshot: "presentation-editor",
    logo: "wordmark",
    finalCta: {
      heading: "Ready to present with XS Presentation?",
      body: "Open the web application and start building your next deck.",
    },
    sections: [
      {
        title: "Slide Creation & Layouts",
        body: "Compose slides quickly with a library of balanced layouts and smart alignment.",
        icon: "slides",
      },
      {
        title: "AI Presentation Assistant",
        body: "Describe your goal or audience and let the assistant help shape your deck.",
        icon: "sparkles",
      },
      {
        title: "Presenter Mode & Notes",
        body: "Present distraction-free with talking points and slide navigation at your fingertips.",
        icon: "monitor",
      },
      {
        title: "Transitions & Motion",
        body: "Restrained transitions that guide attention instead of stealing it.",
        icon: "play",
      },
      {
        title: "Themes & Typography",
        body: "Professional type and themes — including monospace options — for decks that look sharp.",
        icon: "palette",
      },
      {
        title: "Export Your Deck",
        body: "Export presentations when your slides are ready to take anywhere.",
        icon: "download",
      },
      {
        title: "Share & Collaborate",
        body: "Share presentations and invite collaborators by email.",
        icon: "share",
      },
    ],
    useCases: ["Pitch decks", "Lectures and workshops", "Quarterly reviews", "Team updates"],
    release: {
      version: "1.0.0",
      releaseDate: "November 2026",
      status: "stable",
      releaseNotes: [
        "Slide editor with professional layouts",
        "AI presentation assistant",
        "Presenter mode with talking points",
        "Export and sharing",
      ],
      builds: withWeb(planned(["windows", "macos", "linux", "android"]), presUrl),
    },
  },
  {
    slug: "xs-one",
    name: "XS One",
    short: "XS One",
    domain: "Productivity",
    category: "Task management",
    tagline: "Every task. One place.",
    description:
      "Personal and team task management with projects, to-do lists, scheduling, reminders and a progress dashboard — the evolution of WorkOS.",
    status: "beta",
    webAppUrl: oneUrl,
    openLabel: "Open XS One",
    preview: "one",
    sections: [
      {
        title: "Personal & team tasks",
        body: "Capture tasks for yourself or assign them across your team.",
      },
      { title: "Projects and lists", body: "Group work into projects and focused to-do lists." },
      {
        title: "Scheduling and reminders",
        body: "Due dates and priorities keep the important things in view.",
      },
      { title: "Productivity dashboard", body: "See progress across projects at a glance." },
    ],
    useCases: ["Daily planning", "Team sprints", "Personal goals"],
    release: {
      version: "1.0.0",
      releaseDate: "2026-11-29",
      status: "preview",
      releaseNotes: [
        "Web app with projects, tasks, priorities and due dates",
        "Progress dashboard",
        "Android 1.0.0 available now — desktop apps in development",
      ],
      builds: withWeb(
        planned(["web", "android", "windows", "macos", "linux"]).map((b) =>
          b.platform === "android"
            ? {
                ...b,
                availability: "available" as const,
                downloadUrl:
                  "https://github.com/workingosofficial-org/xoensoft/releases/download/v1.0.0/xs-one-1.0.0.apk",
                fileSize: "27 MB",
              }
            : b,
        ),
        oneUrl,
      ),
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const platformLabel: Record<Platform, string> = {
  windows: "Windows",
  macos: "macOS",
  linux: "Linux",
  android: "Android",
  web: "Web",
};

export const statusLabel: Record<ProductStatus, string> = {
  available: "Available",
  beta: "Public beta",
  "in-development": "In development",
};

export const isDownloadable = (b: PlatformBuild) =>
  b.availability === "available" && !!b.downloadUrl;
