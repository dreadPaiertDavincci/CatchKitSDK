import { CONTENT, GITHUB_URL, NPM_ORG_URL, type Lang } from '../data/landingData';

export function Footer({ lang }: { lang: Lang }) {
  const t = CONTENT[lang].footer;

  return (
    <footer className="bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/catchkit-logo.png"
            alt="CatchKit Logo"
            className="h-7 w-7 rounded-md border border-zinc-800 bg-[#0C0C10] p-0.5 object-contain"
          />
          <span className="text-sm font-semibold text-white">CatchKit</span>
          <span className="text-xs text-zinc-500">• {t.tagline}</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-zinc-400">
          <a href={NPM_ORG_URL} target="_blank" rel="noreferrer" className="hover:text-white">
            {t.npm}
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-white">
            {t.github}
          </a>
          <a href="#faq" className="hover:text-white">
            {t.faq}
          </a>
          <span className="text-zinc-600">{t.license}</span>
        </div>
      </div>
    </footer>
  );
}
