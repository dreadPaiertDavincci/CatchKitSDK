import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Copy, Download, Package, Terminal } from 'lucide-react';
import { CONTENT, type Lang } from '../data/landingData';

interface DocumentationProps {
  lang: Lang;
  onOpenDocs: () => void;
}

export function Documentation({ lang, onOpenDocs }: DocumentationProps) {
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);
  const t = CONTENT[lang].docsSection;

  const handleCopy = async (pkgName: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedPkg(pkgName);
      setTimeout(() => setCopiedPkg(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="documentation" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-zinc-400">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenDocs}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-500"
          >
            <BookOpen className="h-4 w-4" />
            {t.openFull}
            <ArrowRight className={`h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Packages Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.packages.map((pkg) => {
            const isJava = pkg.name.includes('Java');
            return (
              <div
                key={pkg.name}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-5"
              >
                <div>
                  <div dir="ltr" className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <Package className="h-4 w-4 shrink-0 text-rose-500" />
                      <h3 className="truncate font-mono text-sm font-semibold text-white">
                        {pkg.name}
                      </h3>
                    </div>
                    {isJava && (
                      <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                        JAR
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">{pkg.role}</p>
                </div>

                <div
                  dir="ltr"
                  className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-[#09090B] px-3 py-2"
                >
                  <code className="min-w-0 break-all font-mono text-xs text-zinc-200">
                    {pkg.installCmd}
                  </code>
                  {isJava ? (
                    <a
                      href="/downloads/catchkit-sdk-1.0.0.jar"
                      download="catchkit-sdk-1.0.0.jar"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-rose-500"
                    >
                      <Download className="h-3 w-3" />
                      JAR
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopy(pkg.name, pkg.installCmd)}
                      className="shrink-0 rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                      aria-label={`Copy ${pkg.name} install command`}
                    >
                      {copiedPkg === pkg.name ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* CLI Commands Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#0C0C10]">
          <div className="flex items-center gap-2 border-b border-zinc-800/80 bg-[#111116] px-5 py-3.5">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">{t.cliTitle}</h3>
          </div>
          <div className="divide-y divide-zinc-800/70">
            {t.cliCommands.map((row) => (
              <div
                key={row.cmd}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <code
                  dir="ltr"
                  className="font-mono text-xs font-semibold text-rose-400 sm:text-sm"
                >
                  {row.cmd}
                </code>
                <span className="text-sm text-zinc-400">{row.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
