import { CONTENT, type Lang } from '../data/landingData';

const badgeStyles: Record<'rose' | 'emerald' | 'sky' | 'amber', string> = {
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-400',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
};

export function Features({ lang }: { lang: Lang }) {
  const t = CONTENT[lang].featuresSection;

  return (
    <section id="features" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-zinc-400">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-6 transition-colors hover:border-zinc-700 hover:bg-[#111116]"
            >
              <span
                dir="ltr"
                className={`inline-flex rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium ${badgeStyles[item.accent]}`}
              >
                {item.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
