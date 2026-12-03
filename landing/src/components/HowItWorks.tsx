import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CODE_SNIPPETS, CONTENT, type Lang } from '../data/landingData';

type EnvKey = keyof typeof CODE_SNIPPETS;

export function HowItWorks({ lang }: { lang: Lang }) {
  const [activeEnv, setActiveEnv] = useState<EnvKey>('node');
  const [copiedCode, setCopiedCode] = useState(false);

  const t = CONTENT[lang].howItWorksSection;
  const current = CODE_SNIPPETS[activeEnv];

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="how-it-works" className="border-b border-zinc-800/80 bg-[#0C0C10]/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
        </div>

        {/* 3 Steps */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-6"
            >
              <span className="font-mono text-xs font-bold text-rose-400">STEP {item.step}</span>
              <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Code Tabs */}
        <div
          dir="ltr"
          className="mt-10 overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#09090B] shadow-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 bg-[#0C0C10] px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(CODE_SNIPPETS) as EnvKey[]).map((key) => {
                const isActive = key === activeEnv;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveEnv(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-rose-600 text-white'
                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                    }`}
                  >
                    {CODE_SNIPPETS[key].label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={copySnippet}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111116] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  {t.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {t.copyCode}
                </>
              )}
            </button>
          </div>

          <div className="border-b border-zinc-800/60 bg-[#0C0C10]/60 px-4 py-2 font-mono text-xs text-emerald-400">
            $ {current.install}
          </div>

          <pre className="overflow-x-auto p-5 text-left font-mono text-xs leading-6 text-zinc-200 sm:text-sm">
            <code>{current.code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
