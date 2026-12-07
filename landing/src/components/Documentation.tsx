import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Coffee, Copy, Download, Package, Terminal } from 'lucide-react';
import { CONTENT, type Lang } from '../data/landingData';

interface DocumentationProps {
  lang: Lang;
  onOpenDocs: () => void;
}

type DocTab = 'ts' | 'java' | 'cli';

export function Documentation({ lang, onOpenDocs }: DocumentationProps) {
  const [activeTab, setActiveTab] = useState<DocTab>('ts');
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);
  const isAr = lang === 'ar';
  const t = CONTENT[lang].docsSection;

  const tsPackages = t.packages.filter((p) => p.name.startsWith('@catchkit-dev/') && !p.name.endsWith('/cli'));

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedPkg(key);
      setTimeout(() => setCopiedPkg(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="documentation" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {isAr ? 'الحزم والإصدارات وطريقة التثبيت' : 'Packages, Versions & Installation'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {isAr
                ? 'اختر بيئة عملك لمشاهدة الحزم المتاحة والإصدارات وطريقة التثبيت مباشرة.'
                : 'Pick your runtime to view available packages, current versions, and install commands.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDocs}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-500 sm:w-auto"
          >
            <BookOpen className="h-4 w-4" />
            {t.openFull}
            <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Version Summary Strip */}
        <div
          dir="ltr"
          className="mt-7 flex flex-wrap items-center gap-2.5 rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-3 text-xs"
        >
          <span className="rounded-lg bg-rose-500/10 px-3 py-1.5 font-mono font-semibold text-rose-400">
            @catchkit-dev/sdk v1.0.1
          </span>
          <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 font-mono font-semibold text-emerald-400">
            @catchkit-dev/cli v1.1.3
          </span>
          <span className="rounded-lg bg-amber-500/10 px-3 py-1.5 font-mono font-semibold text-amber-300">
            Java SDK v1.0.0 (Java 17+)
          </span>
        </div>

        {/* Clean Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('ts')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'ts'
                ? 'border-rose-500/50 bg-rose-500/10 text-white'
                : 'border-zinc-800 bg-[#0C0C10] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Package className="h-4 w-4 text-rose-400" />
            <span>{isAr ? 'TypeScript / Node.js (npm)' : 'TypeScript / Node.js (npm)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('java')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'java'
                ? 'border-amber-500/50 bg-amber-500/10 text-white'
                : 'border-zinc-800 bg-[#0C0C10] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Coffee className="h-4 w-4 text-amber-400" />
            <span>{isAr ? 'Java 17+ (JAR / Maven / Gradle)' : 'Java 17+ (JAR / Maven / Gradle)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cli')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'cli'
                ? 'border-emerald-500/50 bg-emerald-500/10 text-white'
                : 'border-zinc-800 bg-[#0C0C10] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>{isAr ? 'أداة CLI والداشبورد' : 'CLI & Dashboard'}</span>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'ts' && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {tsPackages.map((pkg) => (
              <div
                key={pkg.name}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-5 transition-colors hover:border-zinc-700"
              >
                <div>
                  <div dir="ltr" className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-sm font-semibold text-white">
                      {pkg.name}
                    </span>
                    <span className="shrink-0 rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                      npm
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{pkg.role}</p>
                </div>

                <div
                  dir="ltr"
                  className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#09090B] px-3.5 py-2.5"
                >
                  <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-xs text-zinc-200">
                    {pkg.installCmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(pkg.name, pkg.installCmd)}
                    className="shrink-0 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                    aria-label={`Copy ${pkg.name}`}
                  >
                    {copiedPkg === pkg.name ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'java' && (
          <div className="mt-6 rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span dir="ltr" className="font-mono text-base font-bold text-white">
                    dev.catchkit:catchkit-sdk
                  </span>
                  <span className="rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300">
                    v1.0.0 • Java 17+
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  {isAr
                    ? 'حزمة مكتبية مجمّعة (JAR) تشتغل على Java العادية و JavaFX و Spring Boot بدون أي مكتبات خارجية.'
                    : 'Pre-compiled zero-dependency JAR supporting Core Java, JavaFX, and Spring Boot.'}
                </p>
              </div>

              <a
                href="/downloads/catchkit-sdk-1.0.0.jar"
                download="catchkit-sdk-1.0.0.jar"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
              >
                <Download className="h-4 w-4" />
                {isAr ? 'تحميل catchkit-sdk-1.0.0.jar' : 'Download catchkit-sdk-1.0.0.jar'}
              </a>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-zinc-800/80 bg-[#09090B] p-4">
                <p className="text-xs font-bold text-white">1. IntelliJ / Eclipse / JavaFX</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {isAr
                    ? 'أضف الملف مباشرة من Project Structure → Libraries أو Build Path.'
                    : 'Attach the JAR directly via Project Structure → Libraries or Build Path.'}
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800/80 bg-[#09090B] p-4">
                <p className="text-xs font-bold text-white">2. Maven (pom.xml)</p>
                <p dir="ltr" className="mt-1.5 break-all font-mono text-[11px] leading-relaxed text-zinc-300">
                  mvn install:install-file -Dfile=catchkit-sdk-1.0.0.jar -DgroupId=dev.catchkit -DartifactId=catchkit-sdk -Dversion=1.0.0 -Dpackaging=jar
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800/80 bg-[#09090B] p-4">
                <p className="text-xs font-bold text-white">3. Gradle (build.gradle)</p>
                <p dir="ltr" className="mt-1.5 font-mono text-[11px] leading-relaxed text-zinc-300">
                  implementation files(&apos;libs/catchkit-sdk-1.0.0.jar&apos;)
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cli' && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#0C0C10]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 bg-[#111116] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">{t.cliTitle}</h3>
              </div>
              <code dir="ltr" className="rounded-lg bg-zinc-900 px-2.5 py-1 font-mono text-xs text-emerald-400">
                npm i -g @catchkit-dev/cli
              </code>
            </div>
            <div className="divide-y divide-zinc-800/70">
              {t.cliCommands.map((row) => (
                <div
                  key={row.cmd}
                  className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <code dir="ltr" className="font-mono text-xs font-semibold text-rose-400 sm:text-sm">
                    {row.cmd}
                  </code>
                  <span className="text-xs text-zinc-400 sm:text-sm">{row.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
