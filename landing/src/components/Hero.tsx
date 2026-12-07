import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Github,
  Lock,
  ShieldCheck,
  Star,
  Terminal,
} from 'lucide-react';
import { CONTENT, GITHUB_URL, type Lang } from '../data/landingData';

interface HeroProps {
  lang: Lang;
  stars: number | null;
  onOpenDocs: () => void;
}

export function Hero({ lang, stars, onOpenDocs }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [runtimeTab, setRuntimeTab] = useState<'node' | 'java'>('node');
  const t = CONTENT[lang].hero;
  const installCommand =
    runtimeTab === 'node'
      ? 'npm install @catchkit-dev/sdk @catchkit-dev/integration-node'
      : 'npx @catchkit-dev/cli start  # + catchkit-sdk-1.0.0.jar';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="get-started" className="border-b border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
        {/* Top SaaS Brand Logo + Release Pill */}
        <div className="mx-auto flex flex-col items-center gap-4">
          <img
            src="/catchkit-logo.png"
            alt="CatchKit Logo"
            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-[11px] font-semibold text-rose-300 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            {t.pill}
          </span>
        </div>

        {/* Crisp SaaS Headline */}
        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.18]">
          {t.titleStart}
          <span className="mt-1.5 block text-rose-500">{t.titleHighlight}</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
          {t.subtitle}
        </p>

        {/* Primary SaaS Actions + GitHub Stars */}
        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={onOpenDocs}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-500 sm:w-auto"
          >
            <BookOpen className="h-4 w-4" />
            {t.ctaDocs}
            <ArrowRight className={`h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>

          <a
            href="/downloads/catchkit-sdk-1.0.0.jar"
            download="catchkit-sdk-1.0.0.jar"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 sm:w-auto"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'ar' ? 'تحميل Java SDK (.jar)' : 'Java SDK (.jar)'}</span>
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-zinc-800 bg-[#0C0C10] px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-[#111116] sm:w-auto"
          >
            <Github className="h-4 w-4" />
            <span>{t.ctaGithub}</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-2 py-0.5 text-xs font-bold tabular-nums text-amber-400">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {stars ?? 0}
            </span>
          </a>
        </div>

        {/* Runtime Switcher + Clean Install Command */}
        <div className="mx-auto mt-7 max-w-2xl">
          <div className="mb-3 flex justify-center">
            <div className="inline-flex rounded-xl border border-zinc-800/80 bg-[#0C0C10] p-1">
              <button
                type="button"
                onClick={() => setRuntimeTab('node')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  runtimeTab === 'node'
                    ? 'bg-rose-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Node.js / TypeScript
              </button>
              <button
                type="button"
                onClick={() => setRuntimeTab('java')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  runtimeTab === 'java'
                    ? 'bg-rose-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Java 17+ / JavaFX / Spring
              </button>
            </div>
          </div>
          <div
            dir="ltr"
            className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#0C0C10] px-3.5 py-2.5 text-left sm:gap-3 sm:px-4"
          >
            <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto font-mono text-xs text-zinc-200 sm:text-[13px]">
              <Terminal className="h-4 w-4 shrink-0 text-rose-500" />
              <span className="whitespace-nowrap">{installCommand}</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111116] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  {t.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {t.copy}
                </>
              )}
            </button>
          </div>
        </div>

        {/* SaaS Capability Highlights */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            {t.trust1}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-rose-500" />
            {t.trust2}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-4 w-4 text-emerald-500" />
            {t.trust3}
          </span>
        </div>

        {/* SaaS Product Window Showcase */}
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#0C0C10] shadow-2xl shadow-black/40">
          <div
            dir="ltr"
            className="flex items-center justify-between border-b border-zinc-800/80 bg-[#111116] px-4 py-2.5"
          >
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="rounded-md border border-zinc-800 bg-[#09090B] px-3 py-0.5 font-mono text-[11px] text-zinc-400">
              {t.windowTitle}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {t.windowStatus}
            </div>
          </div>

          <div className="p-2 sm:p-3">
            <img
              src="/image.png"
              alt="CatchKit SaaS Dashboard"
              className="w-full rounded-xl border border-zinc-800/70 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
