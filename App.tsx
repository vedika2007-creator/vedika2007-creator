import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Monitor,
  Smartphone,
  Sun,
  Moon,
  Code2,
  Eye,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  REPOSITORY_AUDIT,
  SKILL_CATEGORIES,
  SVG_ASSETS,
  type SvgAssetItem,
} from './data/profileData';

type ViewportMode = 'desktop' | 'mobile';
type CanvasTheme = 'dark' | 'light';
type ReadmeView = 'rendered' | 'source';
type AuditFilter = 'all' | 'featured' | 'community' | 'omitted';

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [canvasTheme, setCanvasTheme] = useState<CanvasTheme>('dark');
  const [readmeView, setReadmeView] = useState<ReadmeView>('rendered');
  const [auditFilter, setAuditFilter] = useState<AuditFilter>('all');
  const [readmeSource, setReadmeSource] = useState<string>('');
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeAsset, setActiveAsset] = useState<SvgAssetItem | null>(null);

  useEffect(() => {
    fetch('/README.md')
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load README.md');
        return res.text();
      })
      .then((text) => setReadmeSource(text))
      .catch(() => setSourceError('Could not load local README.md source.'));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyReadme = async () => {
    if (!readmeSource) return;
    try {
      await navigator.clipboard.writeText(readmeSource);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadFile = async (url: string, filename: string) => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      // Fallback if download stream fails
    }
  };

  const filteredAudit = REPOSITORY_AUDIT.filter((repo) => {
    if (auditFilter === 'all') return true;
    if (auditFilter === 'featured') return repo.status.startsWith('Featured');
    if (auditFilter === 'community') return repo.status === 'Community Showcase';
    return repo.status === 'Not Featured';
  });

  const isDarkCanvas = canvasTheme === 'dark';

  return (
    <div className="min-h-screen bg-[#EAF6FD] text-[#071526]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#8CCDF5]/50 bg-[#FFFFFF]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#preview"
            className="font-display text-lg font-extrabold tracking-tight text-[#071526] whitespace-nowrap shrink-0"
          >
            Vedika Bomble
          </a>

          {/* Zone 2: 4 Concise Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#123456]">
            <a
              href="#preview"
              className="hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0"
            >
              Preview
            </a>
            <a
              href="#projects"
              className="hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0"
            >
              Repo Audit
            </a>
            <a
              href="#assets"
              className="hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0"
            >
              SVG Assets
            </a>
            <a
              href="#publish"
              className="hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0"
            >
              Publish Guide
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <button
            type="button"
            onClick={handleCopyReadme}
            disabled={!readmeSource}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563A6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied README' : 'Copy README.md'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 py-10 space-y-16">
        {/* Intro & Interactive Studio Toolbar */}
        <section id="preview" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono font-medium text-[#2563A6]">
                vedika2007-creator / vedika2007-creator · Profile Redesign Preview
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071526] text-balance">
                GitHub Profile Portfolio &amp; Animated SVG Studio
              </h1>
              <p className="text-sm sm:text-base text-[#123456] leading-relaxed">
                Verified redesign built directly from your public repositories, live Vercel deployments, and custom light-blue animated vector assets.
              </p>
            </div>

            {/* Workspace Toolbar Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Viewport Toggle */}
              <div className="flex items-center gap-1 rounded-lg bg-[#FFFFFF] p-1 border border-[#8CCDF5]/60">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewport === 'desktop'
                      ? 'bg-[#0B1F35] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewport === 'mobile'
                      ? 'bg-[#0B1F35] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Mobile</span>
                </button>
              </div>

              {/* GitHub Canvas Theme Toggle */}
              <div className="flex items-center gap-1 rounded-lg bg-[#FFFFFF] p-1 border border-[#8CCDF5]/60">
                <button
                  type="button"
                  onClick={() => setCanvasTheme('dark')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    canvasTheme === 'dark'
                      ? 'bg-[#0B1F35] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>GitHub Dark</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCanvasTheme('light')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    canvasTheme === 'light'
                      ? 'bg-[#2563A6] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>GitHub Light</span>
                </button>
              </div>

              {/* Rendered vs Source Toggle */}
              <div className="flex items-center gap-1 rounded-lg bg-[#FFFFFF] p-1 border border-[#8CCDF5]/60">
                <button
                  type="button"
                  onClick={() => setReadmeView('rendered')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    readmeView === 'rendered'
                      ? 'bg-[#0B1F35] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Rendered</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadmeView('source')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    readmeView === 'source'
                      ? 'bg-[#0B1F35] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Markdown</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleDownloadFile('/README.md', 'README.md')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#0B1F35] border border-[#8CCDF5] hover:border-[#2563A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download README.md</span>
              </button>
            </div>
          </div>

          {/* GitHub Profile Canvas Container */}
          <div
            className={`mx-auto transition-all duration-200 rounded-2xl border overflow-hidden ${
              viewport === 'mobile' ? 'max-w-[412px]' : 'w-full'
            } ${
              isDarkCanvas
                ? 'bg-[#0d1117] text-[#e6edf3] border-[#30363d]'
                : 'bg-[#ffffff] text-[#1f2328] border-[#d0d7de]'
            }`}
          >
            {/* Simulated GitHub File Header */}
            <div
              className={`flex items-center justify-between px-5 py-3 text-xs font-mono border-b ${
                isDarkCanvas
                  ? 'bg-[#161b22] border-[#30363d] text-[#8b949e]'
                  : 'bg-[#f6f8fa] border-[#d0d7de] text-[#656d76]'
              }`}
            >
              <span>vedika2007-creator / README.md</span>
              <span>{viewport === 'mobile' ? '412px Mobile View' : 'Desktop Profile View'}</span>
            </div>

            {readmeView === 'source' ? (
              <div className="p-6 overflow-x-auto">
                {sourceError ? (
                  <p className="text-sm text-rose-500">{sourceError}</p>
                ) : (
                  <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap break-words">
                    {readmeSource || 'Loading README.md...'}
                  </pre>
                )}
              </div>
            ) : (
              <div className="p-5 sm:p-8 space-y-8">
                {/* A. Animated Hero */}
                <div className="w-full">
                  <img
                    src="/assets/vedika-hero.svg"
                    alt="Vedika Bomble — Computer Engineering Student, Full-Stack Developer, AI/ML Enthusiast, Creative Technologist"
                    className="w-full h-auto rounded-xl"
                  />
                </div>

                {/* B. About Me */}
                <div className="space-y-4">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    About Me
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed opacity-90">
                    I am <strong>Vedika Vinay Bomble</strong>, a{' '}
                    <strong>B.Tech Computer Engineering</strong> student at{' '}
                    <strong>Pillai College of Engineering</strong>. My work sits at the intersection
                    of <strong>full-stack software engineering</strong>,{' '}
                    <strong>applied AI and machine learning</strong>, and{' '}
                    <strong>thoughtful interface design</strong>.
                  </p>
                  <p className="text-sm sm:text-[15px] leading-relaxed opacity-90">
                    Rather than stopping at theoretical coursework, I build end-to-end
                    applications—from React and TypeScript web platforms backed by FastAPI or Node.js
                    and relational/cloud databases, to desktop Java systems and computer-vision
                    research pipelines.
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm opacity-90">
                    <li>
                      <strong>Education:</strong> B.Tech in Computer Engineering, Pillai College of
                      Engineering
                    </li>
                    <li>
                      <strong>Core Focus:</strong> Full-stack web systems, practical AI tooling, and
                      core computer science fundamentals in Java and Data Structures
                    </li>
                    <li>
                      <strong>Approach:</strong> Clean architecture, purposeful user experiences,
                      and verifiable working code
                    </li>
                  </ul>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* C. What I'm Building */}
                <div className="space-y-4">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    What I&apos;m Building
                  </h2>
                  <div
                    className={`grid gap-4 ${
                      viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                    }`}
                  >
                    {[
                      {
                        title: 'Full-Stack Development',
                        desc: 'Designing responsive web platforms with React, TypeScript, Vite, Tailwind CSS, FastAPI, Node.js, Express, SQLite, and Firebase Firestore.',
                      },
                      {
                        title: 'Artificial Intelligence & Machine Learning',
                        desc: 'Exploring computer vision, facial micro-expression analysis, and structured career/task intelligence systems using Python, PyTorch, TensorFlow, OpenCV, and MediaPipe.',
                      },
                      {
                        title: 'Data Structures & Algorithms',
                        desc: 'Strengthening object-oriented engineering and algorithmic problem-solving in Java and C across desktop simulations and backend logic.',
                      },
                      {
                        title: 'Creative Technology',
                        desc: 'Crafting interactive web experiences, campus event platforms, and animated vector interfaces with high visual clarity and responsive craft.',
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className={`rounded-lg p-4 border ${
                          isDarkCanvas
                            ? 'border-[#30363d] bg-[#161b22]/50'
                            : 'border-[#d0d7de] bg-[#f6f8fa]'
                        }`}
                      >
                        <h3 className="font-semibold text-sm mb-1.5">{item.title}</h3>
                        <p className="text-xs sm:text-sm leading-relaxed opacity-85">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* D. Featured Projects */}
                <div className="space-y-4">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    Featured Projects
                  </h2>
                  <p className="text-sm opacity-85">
                    Selected repositories from{' '}
                    <a
                      href="https://github.com/vedika2007-creator?tab=repositories"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#56A8E8] hover:underline"
                    >
                      vedika2007-creator
                    </a>
                    , verified directly against their implementations and live deployments.
                  </p>

                  <div
                    className={`grid gap-5 ${
                      viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                    }`}
                  >
                    {FEATURED_PROJECTS.map((project) => (
                      <div
                        key={project.name}
                        className={`rounded-xl border p-4 flex flex-col justify-between space-y-3 ${
                          isDarkCanvas
                            ? 'border-[#30363d] bg-[#161b22]/40'
                            : 'border-[#d0d7de] bg-[#ffffff]'
                        }`}
                      >
                        <div className="space-y-3">
                          {project.bannerAsset && (
                            <a href={project.url} target="_blank" rel="noreferrer" className="block">
                              <img
                                src={project.bannerAsset}
                                alt={project.name}
                                className="w-full h-auto rounded-lg"
                              />
                            </a>
                          )}
                          <p className="text-xs font-mono opacity-75">{project.status}</p>
                          <p className="text-sm leading-relaxed opacity-90">{project.summary}</p>
                        </div>

                        <div className="space-y-2 pt-2">
                          <p className="text-xs opacity-80">
                            <strong>Stack:</strong> {project.stack.join(' · ')}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#56A8E8] hover:underline"
                            >
                              <span>GitHub Repository</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            {project.liveUrl && (
                              <>
                                <span aria-hidden="true" className="opacity-40">
                                  ·
                                </span>
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-[#56A8E8] hover:underline"
                                >
                                  <span>Live Demo (Vercel)</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* E. Skills & Technologies */}
                <div className="space-y-4">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    Skills &amp; Technologies
                  </h2>
                  <div
                    className={`grid gap-4 ${
                      viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <div
                        key={cat.title}
                        className={`rounded-lg p-3.5 border ${
                          isDarkCanvas
                            ? 'border-[#30363d] bg-[#161b22]/40'
                            : 'border-[#d0d7de] bg-[#f6f8fa]'
                        }`}
                      >
                        <h3 className="text-xs font-semibold mb-1">{cat.title}</h3>
                        <p className="text-xs leading-relaxed opacity-85">{cat.items}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 flex justify-center">
                    <img
                      src="https://skillicons.dev/icons?i=python,java,ts,js,c,react,vite,tailwind,fastapi,nodejs,express,firebase,sqlite,pytorch,tensorflow,opencv,git,github,vscode,vercel&perline=10&theme=dark"
                      alt="Verified Technology Stack Icons"
                      referrerPolicy="no-referrer"
                      className="max-w-full h-auto"
                    />
                  </div>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* F. Academic & Community Foundation */}
                <div className="space-y-3">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    Academic &amp; Community Foundation
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm opacity-90">
                    <li>
                      <strong>Pillai College of Engineering</strong> — Pursuing{' '}
                      <strong>B.Tech in Computer Engineering</strong>
                    </li>
                    <li>
                      <strong>GDG On Campus PCE</strong> — Built the interactive{' '}
                      <a
                        href="https://github.com/vedika2007-creator/GDG-WORKSHOP-LANDING-PAGE"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#56A8E8] hover:underline"
                      >
                        GDG Workshop Series Landing Page
                      </a>{' '}
                      for campus developer workshops
                    </li>
                    <li>
                      <strong>Alegria 2026</strong> — Built the{' '}
                      <a
                        href="https://github.com/vedika2007-creator/Alegria-2026"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#56A8E8] hover:underline"
                      >
                        Alegria 2026 Web Showcase
                      </a>{' '}
                      in React and TypeScript for Pillai Group of Institutions&apos; intercollegiate
                      festival
                    </li>
                  </ul>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* G. GitHub Contribution Activity */}
                <div className="space-y-4">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    GitHub Contribution Activity
                  </h2>
                  <div className="space-y-4 flex flex-col items-center">
                    <img
                      src="https://raw.githubusercontent.com/vedika2007-creator/vedika2007-creator/output/github-contribution-grid-snake.svg"
                      alt="Vedika Bomble GitHub Contribution Snake"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto"
                    />
                    <img
                      src="https://ghchart.rshah.org/2563A6/vedika2007-creator"
                      alt="Vedika Bomble Genuine GitHub Contribution Heatmap"
                      referrerPolicy="no-referrer"
                      className="w-[92%] h-auto rounded-md bg-white/95 p-2"
                    />
                  </div>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* H. GitHub Statistics */}
                <div className="space-y-4">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    GitHub Statistics
                  </h2>
                  <div className="space-y-4">
                    <div
                      className={`grid gap-3 ${
                        viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      <img
                        src="https://github-readme-stats.vercel.app/api?username=vedika2007-creator&show_icons=true&hide_border=false&bg_color=071526&title_color=8CCDF5&icon_color=56A8E8&text_color=EAF6FD&border_color=123456&include_all_commits=true"
                        alt="Vedika Bomble GitHub Statistics"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto rounded-lg"
                      />
                      <img
                        src="https://github-readme-stats.vercel.app/api/top-langs/?username=vedika2007-creator&layout=compact&hide_border=false&bg_color=071526&title_color=8CCDF5&text_color=EAF6FD&border_color=123456"
                        alt="Vedika Bomble Top Languages"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                    <div className="flex justify-center">
                      <img
                        src="https://streak-stats.demolab.com?user=vedika2007-creator&background=071526&border=123456&stroke=123456&ring=56A8E8&fire=8CCDF5&currStreakNum=FFFFFF&sideNums=FFFFFF&currStreakLabel=8CCDF5&sideLabels=8CCDF5&dates=C6E8FA"
                        alt="Vedika Bomble GitHub Contribution Streak"
                        referrerPolicy="no-referrer"
                        className={`${viewport === 'mobile' ? 'w-full' : 'w-[70%]'} h-auto rounded-lg`}
                      />
                    </div>
                  </div>
                </div>

                <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

                {/* I. Connect With Me */}
                <div className="space-y-3">
                  <h2
                    className={`font-display text-xl sm:text-2xl font-bold pb-2 border-b ${
                      isDarkCanvas
                        ? 'border-[#21262d] text-[#f0f6fc]'
                        : 'border-[#d8dee4] text-[#1f2328]'
                    }`}
                  >
                    Connect With Me
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm">
                    <li>
                      <strong>GitHub:</strong>{' '}
                      <a
                        href="https://github.com/vedika2007-creator"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#56A8E8] hover:underline"
                      >
                        github.com/vedika2007-creator
                      </a>
                    </li>
                    <li>
                      <strong>TalentForge Live Deployment:</strong>{' '}
                      <a
                        href="https://talent-forge-theta.vercel.app"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#56A8E8] hover:underline"
                      >
                        talent-forge-theta.vercel.app
                      </a>
                    </li>
                    <li>
                      <strong>TaskFlow-ActionIQ Live Deployment:</strong>{' '}
                      <a
                        href="https://taskflow-sigma-hazel.vercel.app"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#56A8E8] hover:underline"
                      >
                        taskflow-sigma-hazel.vercel.app
                      </a>
                    </li>
                  </ul>
                </div>

                {/* J. Animated Footer */}
                <div className="pt-2">
                  <img
                    src="/assets/vedika-footer.svg"
                    alt="Vedika Bomble — @vedika2007-creator"
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Repository Audit Table */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-[#071526]">
                Repository Verification Audit
              </h2>
              <p className="text-sm text-[#123456]">
                All 12 public repositories under vedika2007-creator were inspected before selecting featured projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#FFFFFF] p-1 border border-[#8CCDF5]/60">
              {(
                [
                  ['all', 'All (12)'],
                  ['featured', 'Featured (6)'],
                  ['community', 'Community (3)'],
                  ['omitted', 'Omitted (3)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAuditFilter(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    auditFilter === key
                      ? 'bg-[#0B1F35] text-white'
                      : 'text-[#123456] hover:text-[#071526]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#8CCDF5]/60 bg-[#FFFFFF]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#C6E8FA] bg-[#F4FAFE] text-xs font-semibold text-[#123456]">
                  <th className="py-3.5 px-5">Repository</th>
                  <th className="py-3.5 px-4">Verification Status</th>
                  <th className="py-3.5 px-4">Verified Stack</th>
                  <th className="py-3.5 px-5">Inspection Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAF6FD] text-sm">
                {filteredAudit.map((repo) => (
                  <tr key={repo.name} className="hover:bg-[#F7FBFE] transition-colors">
                    <td className="py-4 px-5 font-medium text-[#071526] whitespace-nowrap">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#2563A6] hover:underline"
                      >
                        <span>{repo.name}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </td>
                    <td className="py-4 px-4 text-xs font-mono text-[#123456] whitespace-nowrap">
                      {repo.status}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#123456]">
                      {repo.stack.join(' · ')}
                    </td>
                    <td className="py-4 px-5 text-xs sm:text-sm text-[#123456] leading-relaxed min-w-[260px]">
                      {repo.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Custom SVG Asset Gallery */}
        <section id="assets" className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-[#071526]">
              Generated SVG Assets
            </h2>
            <p className="text-sm text-[#123456]">
              All custom SMIL-animated and vector assets live under{' '}
              <code className="text-xs bg-[#FFFFFF] px-1.5 py-0.5 rounded border border-[#C6E8FA]">
                assets/
              </code>{' '}
              with unique SVG filter and gradient IDs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SVG_ASSETS.map((asset) => (
              <div
                key={asset.id}
                className="rounded-xl border border-[#8CCDF5]/60 bg-[#FFFFFF] p-4 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setActiveAsset(asset)}
                    className="w-full rounded-lg bg-[#071526] p-2 overflow-hidden cursor-pointer hover:opacity-95 transition-opacity block"
                  >
                    <img
                      src={`/${asset.path}`}
                      alt={asset.role}
                      className="w-full h-28 object-contain"
                    />
                  </button>
                  <div className="space-y-0.5">
                    <p className="text-xs font-mono text-[#2563A6]">
                      {asset.path} · <span className="tabular-nums">{asset.dimensions}</span>
                    </p>
                    <h3 className="text-sm font-bold text-[#071526]">{asset.role}</h3>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#EAF6FD]">
                  <button
                    type="button"
                    onClick={() => setActiveAsset(asset)}
                    className="text-xs font-medium text-[#2563A6] hover:underline cursor-pointer"
                  >
                    Inspect full size
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadFile(`/${asset.path}`, asset.filename)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#EAF6FD] px-3 py-1.5 text-xs font-semibold text-[#0B1F35] hover:bg-[#C6E8FA] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publish & Local Preview Guide */}
        <section id="publish" className="space-y-6 pb-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-[#071526]">
              Preview Locally &amp; Publish with GitHub Desktop
            </h2>
            <p className="text-sm text-[#123456]">
              No changes were pushed automatically. Follow these steps to sync the redesigned files into your local{' '}
              <code className="text-xs bg-[#FFFFFF] px-1.5 py-0.5 rounded border border-[#C6E8FA]">
                vedika2007-creator
              </code>{' '}
              repository.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#8CCDF5]/60 bg-[#FFFFFF] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#071526]">
                1. Local Preview Checklist
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-[#123456] leading-relaxed">
                <li>
                  Copy <code className="text-xs font-mono">README.md</code> and the{' '}
                  <code className="text-xs font-mono">assets/</code> folder into your local{' '}
                  <code className="text-xs font-mono">vedika2007-creator</code> folder.
                </li>
                <li>
                  Open the folder in VS Code and press{' '}
                  <code className="text-xs font-mono">Ctrl+Shift+V</code> (Windows) or{' '}
                  <code className="text-xs font-mono">Cmd+Shift+V</code> (macOS) on{' '}
                  <code className="text-xs font-mono">README.md</code>, or use this live preview studio
                  above.
                </li>
                <li>
                  Keep your existing <code className="text-xs font-mono">.github/workflows/snake.yml</code>,{' '}
                  <code className="text-xs font-mono">first.c</code>, and{' '}
                  <code className="text-xs font-mono">hello.c</code> untouched.
                </li>
              </ol>
            </div>

            <div className="rounded-xl border border-[#8CCDF5]/60 bg-[#FFFFFF] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#071526]">
                2. Publish via GitHub Desktop
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-[#123456] leading-relaxed">
                <li>
                  Open <strong>GitHub Desktop</strong> and select the{' '}
                  <code className="text-xs font-mono">vedika2007-creator/vedika2007-creator</code>{' '}
                  repository.
                </li>
                <li>
                  Review the changed <code className="text-xs font-mono">README.md</code> and newly added{' '}
                  <code className="text-xs font-mono">assets/*.svg</code> files in the left Changes pane.
                </li>
                <li>
                  Enter a commit summary such as{' '}
                  <code className="text-xs font-mono">Redesign GitHub profile with animated blue SVGs</code>{' '}
                  and click <strong>Commit to main</strong>.
                </li>
                <li>
                  Click <strong>Push origin</strong>, then open{' '}
                  <code className="text-xs font-mono">https://github.com/vedika2007-creator</code> to
                  verify the live profile.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal for Inspecting SVGs */}
      {activeAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071526]/80 backdrop-blur-sm p-4"
          onClick={() => setActiveAsset(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-[#56A8E8]/40 bg-[#0B1F35] text-white p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#8CCDF5]">
                  {activeAsset.path} · {activeAsset.dimensions}
                </p>
                <h3 className="font-display text-lg font-bold">{activeAsset.role}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveAsset(null)}
                aria-label="Close SVG preview"
                className="rounded-lg p-2 text-[#C6E8FA] hover:bg-[#123456] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-xl bg-[#071526] p-4 border border-[#2563A6]/40">
              <img
                src={`/${activeAsset.path}`}
                alt={activeAsset.role}
                className="w-full h-auto max-h-[65vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
