export const PROFILE = {
  name: 'Avinash Pathak',
  first: 'Avinash',
  last: 'Pathak',
  title: 'Software Engineer',
  roles: [
    'Software Engineer',
    'Azure Storage @ Microsoft',
    'Distributed Systems',
    'High-performance UI',
  ],
  tagline:
    'I build systems that stay correct and fast under real load — from petabyte-scale storage replication at Azure to a data grid that renders a million rows in the browser.',
  bio: [
    'I engineer software where performance and correctness are non-negotiable. On the Azure Storage team at Microsoft I design and operate cloud-scale features that move and protect customer data across regions.',
    'Earlier, at GrapeCity, I worked on some of the fastest spreadsheet and grid engines in the industry. On the side I ship open-source infrastructure — a self-hosted control plane for AI coding agents, an in-memory Redis-compatible datastore, a virtualized data grid published on npm, an SSO framework, and a JavaScript event-loop visualizer.',
  ],
  email: 'pathakavinash58@gmail.com',
  linkedin: 'https://www.linkedin.com/in/avinash-pathak-720854167/',
  github: 'https://github.com/avi-pathak',
  resume: '/Avinash_Pathak_Resume.pdf',
  avatar: 'https://avatars.githubusercontent.com/u/36784277?v=4',
  location: 'India',
  status: 'AVAILABLE · open to roles',
}

export type SkillGroup = { label: string; cmd: string; items: string[] }

export type SkillLevel = { name: string; level: number }

export const SKILL_LEVELS: SkillLevel[] = [
  { name: 'JavaScript / TypeScript', level: 95 },
  { name: 'C# / .NET', level: 92 },
  { name: 'React / Angular / Next.js', level: 90 },
  { name: 'Azure (Functions, App Service, Bus)', level: 90 },
  { name: 'Docker / Kubernetes', level: 88 },
  { name: 'CI/CD (Azure DevOps, Jenkins, TeamCity)', level: 88 },
  { name: 'Test Automation (Playwright, Selenium)', level: 85 },
  { name: 'Go', level: 82 },
  { name: 'Azure OpenAI / LLM Integration', level: 85 },
  { name: 'SQL Server / MongoDB', level: 83 },
  { name: 'Python', level: 78 },
  { name: 'Terraform / Linux', level: 76 },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Programming Languages',
    cmd: 'languages',
    items: ['JavaScript', 'TypeScript', 'C#', 'Python', 'Go', 'Dart'],
  },
  {
    label: 'Frameworks & Front-End',
    cmd: 'frameworks',
    items: ['Angular', 'React', 'Next.js', 'Node.js', '.NET', 'MVC', 'Web API', 'Microsoft CRM'],
  },
  {
    label: 'Test Automation',
    cmd: 'test-automation',
    items: ['Selenium', 'Playwright', 'xUnit', 'NUnit', 'Jest', 'Cypress'],
  },
  {
    label: 'DevOps',
    cmd: 'devops',
    items: ['Azure DevOps', 'CI/CD Pipelines', 'Jenkins', 'TeamCity', 'Docker', 'Kubernetes'],
  },
  {
    label: 'Azure',
    cmd: 'azure',
    items: ['App Service', 'Service Bus', 'Terraform', 'Linux', 'curl / tcpping / sftp'],
  },
  {
    label: 'Cloud Stack',
    cmd: 'cloud',
    items: ['Azure Functions', 'App Services', 'Static Web Apps', 'Azure Microservices'],
  },
  {
    label: 'Data Storage',
    cmd: 'data',
    items: ['SQL Server', 'MongoDB', 'Azure Queues', 'Azure Tables'],
  },
  {
    label: 'AI',
    cmd: 'ai',
    items: ['Azure OpenAI', 'Cognitive Services', 'LLM Integration', 'Prompt Engineering', 'AI Automation', 'Chatbots'],
  },
  {
    label: 'SaaS Products Built',
    cmd: 'saas',
    items: ['SpreadJS', 'GcExcel', 'Wijmo', 'ComponentOne', 'GcPDF'],
  },
  {
    label: 'Reporting',
    cmd: 'reporting',
    items: ['Wyn', 'Power BI', 'Report Analytics'],
  },
  {
    label: 'Methodology',
    cmd: 'methodology',
    items: ['Agile', 'Scrum'],
  },
]

export const MARQUEE_SKILLS = [
  'JavaScript', 'TypeScript', 'C#', 'Go', 'Python', 'React', 'Angular', 'Next.js',
  '.NET', 'Azure', 'Docker', 'Kubernetes', 'Playwright', 'Azure OpenAI', 'CI/CD',
  'MongoDB', 'Terraform',
]

export type Experience = {
  company: string
  role: string
  period: string
  summary: string
  points: string[]
  tech: string[]
  links?: { label: string; href: string }[]
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'Microsoft',
    role: 'Software Engineer — Azure Storage',
    period: 'Present',
    summary: 'Building and operating cloud-scale storage features on the Azure Storage team.',
    points: [
      'Designed and shipped Object Replication Policy for Azure Blob Storage — an asynchronous, policy-driven engine that replicates blob data and metadata across storage accounts and regions, with change-feed-based tracking so replication is eventually consistent and resumable after failures.',
      'Own features end to end across a globally distributed service: designing the data model, building the .NET/C# service logic, wiring telemetry, and operating it safely at scale through staged rollouts.',
      'Apply distributed-systems fundamentals — idempotency, eventual consistency, back-pressure and partitioning — to keep replication correct under partial failure and huge traffic.',
      'Use Docker and Kubernetes for containerized services and CI/CD pipelines to ship storage features reliably, carrying container and build-system experience directly into Azure product work.',
      'Focus on reliability and scale: everything is built to stay correct while handling enormous request volumes across regions.',
    ],
    tech: ['Azure', 'Blob Storage', 'Distributed Systems', 'C#', '.NET', 'Docker', 'Kubernetes'],
  },
  {
    company: 'GrapeCity',
    role: 'Software Engineer',
    period: 'Earlier',
    summary: 'Built high-performance spreadsheet and grid engines used by developers worldwide.',
    points: [
      'Worked extensively on Wijmo controls and the SpreadJS product — high-performance JavaScript spreadsheet and grid components handling large datasets, formulas, and rich interaction in the browser.',
      'Contributed to Spread.NET, the .NET spreadsheet component, and to GcExcel / Documents for Excel (DsExcel) for server-side spreadsheet generation.',
      'Also built internal tooling and products supporting these component suites.',
      'Owned CI/CD and containerized delivery using Kubernetes, Docker and TeamCity — the pipeline and infrastructure experience I now bring to Azure.',
      'Deep experience with grid virtualization and rendering performance here directly inspired my open-source apgrid data grid.',
    ],
    tech: ['SpreadJS', 'Wijmo', 'Spread.NET', 'GcExcel', 'TypeScript', 'C#', 'Kubernetes', 'Docker', 'TeamCity'],
    links: [
      { label: 'SpreadJS', href: 'https://developer.mescius.com/spreadjs' },
      { label: 'Wijmo', href: 'https://developer.mescius.com/wijmo' },
      { label: 'Spread.NET', href: 'https://developer.mescius.com/spreadnet' },
      { label: 'Documents for Excel (GcExcel)', href: 'https://developer.mescius.com/document-solutions/dot-net-excel-api' },
    ],
  },
]

export type Project = {
  slug: string
  name: string
  tagline: string
  blurb: string
  description: string[]
  highlights: string[]
  tech: string[]
  href: string
  npm?: string
  demoKind: 'apgrid' | 'external' | 'repo'
  demoUrl?: string
  liveUrl?: string
  poster?: string // screenshot/gif shown for external live demos
  accent: string
  year: string
  status?: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'mission-control',
    name: 'Mission Control',
    tagline: 'A self-hosted control plane for AI coding agents across your fleet',
    blurb:
      'Real-time dashboard that monitors every Claude Code / Codex / Gemini session across machines — with push notifications when one is blocked, even when the tab is closed.',
    description: [
      'Mission Control gives you a single live view of every AI coding agent running across your machines and terminals: what it is working on, its git state, resource usage, streaming logs, and token spend — with the ability to stop, restart, or open a read-only terminal into any session from anywhere.',
      'A lightweight Go agent on each host discovers Claude Code, Codex CLI, and Gemini CLI sessions by scanning processes and reading their transcripts, then streams everything to a Go control plane over an outbound WebSocket (no inbound ports on monitored machines). One binary serves the REST API, the WebSocket hub, the cross-compiled agent downloads, and the React dashboard on a single port.',
      'It is fully multi-tenant — workspaces with admin-approved signups, per-workspace machine isolation, and role-based access — and it is packaged as an installable PWA that delivers Web Push notifications the moment a session has been blocked (waiting for approval) past a configurable threshold, so you never leave an agent stuck.',
    ],
    highlights: [
      'Live fleet view over WebSocket — every AI coding session, updating instantly',
      'PWA + Web Push (VAPID): notifies when a session is blocked, even tab-closed',
      'Provider system: Claude Code, Codex CLI, and Gemini CLI — extensible interface',
      'Remote control: stop / restart sessions and read-only terminal streaming',
      'Multi-tenant: workspaces, admin approval, one-machine-one-workspace isolation',
      'Single self-hosted Go binary — SQLite or Postgres, agents connect outbound only',
      'Published multi-arch Docker images; one machine can join multiple servers',
    ],
    tech: ['Go', 'React', 'TypeScript', 'WebSocket', 'Web Push / PWA', 'SQLite / Postgres', 'Docker'],
    href: 'https://github.com/avi-pathak/mission-control.ai',
    demoKind: 'external',
    demoUrl: 'https://github.com/avi-pathak/mission-control.ai',
    liveUrl: 'https://missioncontrol.avinashpathak.dev/',
    poster: '/mission-control.png',
    accent: '#f59e0b',
    year: '2026',
    status: 'Open source · self-hosted',
  },
  {
    slug: 'apgrid',
    name: 'apgrid',
    tagline: 'A virtualized data grid that renders 1M+ rows at 60fps',
    blurb:
      'Framework-independent data grid on npm — millions of rows via recycled DOM, zero runtime dependencies.',
    description: [
      'apgrid is a framework-independent, high-performance data grid inspired by commercial grid architectures I worked on at GrapeCity. It renders over a million rows and hundreds of columns at ~60fps using dual-axis virtualization and a recycled-DOM strategy where node count tracks the viewport, not the dataset.',
      'It is published on npm as @avi-pathak/apgrid and ships as ESM, CJS and UMD with full TypeScript declarations, light/dark themes, and zero runtime dependencies. The demo below is a real, live apgrid instance rendering generated rows in your browser.',
    ],
    highlights: [
      'Published on npm — install with npm i @avi-pathak/apgrid',
      'Dual-axis virtualization — millions of rows, hundreds of columns',
      'Recycled DOM: node count tracks the viewport, not the dataset',
      'Sorting, filtering, drag-to-group row grouping',
      'Multi-level collapsible column groups, frozen rows/columns',
      'Cell editing, resize, reorder, full undo/redo, state serialization',
    ],
    tech: ['TypeScript', 'Virtualization', 'SCSS', 'Webpack', 'Vitest'],
    href: 'https://github.com/avi-pathak/Grid-Component',
    npm: 'https://www.npmjs.com/package/@avi-pathak/apgrid',
    demoKind: 'apgrid',
    accent: '#38bdf8',
    year: '2025',
    status: 'Published on npm',
  },
  {
    slug: 'memcore',
    name: 'memcore',
    tagline: 'A Redis-compatible in-memory datastore in Go',
    blurb:
      'RESP2 over TCP — works with redis-cli unmodified. Predictable memory, non-stalling persistence, first-class metrics.',
    description: [
      'memcore is an in-memory data store compatible with the Redis protocol, written in Go. It speaks RESP2 over TCP so standard Redis clients and redis-cli work without modification.',
      'Rather than claiming to be "faster Redis," it targets three operator priorities: predictable memory on small objects, persistence that does not stall on large datasets, and first-class observability. It is designed as the engine for a hosted service.',
    ],
    highlights: [
      'RESP2 protocol — drop-in for redis-cli and standard clients',
      'Strings, Keys, Lists, Hashes, Sets, ZSets, Server commands',
      'Segmented append log with always / everysec / no fsync policies',
      'Background snapshotting that avoids forking the process',
      'Prometheus metrics: per-command counters, latency histograms, slow log',
      'Runtime-reloadable config via CONFIG SET; parser fuzzed against malformed input',
    ],
    tech: ['Go', 'RESP2 / Redis', 'Prometheus', 'Docker', 'TCP'],
    href: 'https://github.com/avi-pathak/memcore',
    demoKind: 'repo',
    demoUrl: 'https://github.com/avi-pathak/memcore',
    accent: '#f472b6',
    year: '2025',
    status: 'Open source',
  },
  {
    slug: 'easy-sso',
    name: 'easy-sso',
    tagline: 'Provider-agnostic Single Sign-On for Node.js and Go',
    blurb:
      'One AuthProvider interface, many identity providers — Entra ID and Google built in, multi-tenant ready.',
    description: [
      'easy-sso is a provider-agnostic Single Sign-On framework that unifies authentication across identity providers behind a single AuthProvider interface. Available for both Node.js (@easy-sso/node) and Go (easysso).',
      'Okta, Auth0 and Keycloak plug in later with zero public-API changes — the core depends only on the AuthProvider interface.',
    ],
    highlights: [
      'Node.js + Go implementations from one design',
      'Built-in Microsoft Entra ID and Google providers',
      'requireAuth / requireRole middleware helpers',
      'Multi-tenant: tenant allow-list + custom claims',
      'Extensible: new providers with zero public-API changes',
      'Dependency-free Go module',
    ],
    tech: ['TypeScript', 'Go', 'OAuth / OIDC', 'Entra ID', 'Express', 'Fastify'],
    href: 'https://github.com/avi-pathak/easy-sso',
    demoKind: 'repo',
    demoUrl: 'https://github.com/avi-pathak/easy-sso',
    accent: '#818cf8',
    year: '2025',
    status: 'Open source',
  },
  {
    slug: 'loop-scope',
    name: 'LoopScope',
    tagline: 'Watch the JavaScript event loop, step by step',
    blurb:
      'An educational visualizer that animates the call stack and task queues frame-by-frame from a custom interpreter.',
    description: [
      'LoopScope demystifies the single most misunderstood part of JavaScript. Write code, hit Run, and watch animated step-by-step execution across the call stack, Web APIs, microtask and macrotask queues.',
      'It parses code with acorn and runs it through a custom generator-based interpreter that emits snapshots for frame-by-frame animation. The framework-agnostic interpreter core is fully separated from the React visualization layer, which only ever reads snapshots.',
    ],
    highlights: [
      'Custom acorn-based stepping interpreter',
      'Five panels: Call Stack, Web APIs, Micro/Macrotask queues, phase indicator',
      'Run / Step / Pause / Reset + speed slider',
      'Current-line highlighting via Monaco editor',
      'Shows how async/await desugars into the promise model',
      'Five preset examples covering common event-loop pitfalls',
    ],
    tech: ['React', 'TypeScript', 'acorn', 'Monaco', 'Framer Motion', 'Tailwind'],
    href: 'https://github.com/avi-pathak/loop-scope',
    demoKind: 'external',
    demoUrl: 'https://github.com/avi-pathak/loop-scope',
    liveUrl: 'https://loopscope.avinashpathak.dev/',
    poster: '/demo.gif',
    accent: '#34d399',
    year: '2025',
    status: 'Open source',
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
