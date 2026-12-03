import { useState } from 'react';
import { Github, Globe, Menu, Moon, Star, Sun, X } from 'lucide-react';
import { CONTENT, GITHUB_URL, type Lang } from '../data/landingData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  lang: Lang;
  onToggleLang: () => void;
  page: 'home' | 'docs';
  onNavigate: (page: 'home' | 'docs', hash?: string) => void;
  stars: number | null;
}

export function Navbar({
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  page,
  onNavigate,
  stars,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = CONTENT[lang].nav;
  const isLight = theme === 'light';
  const starCount = stars ?? 0;

  const handleLink = (targetPage: 'home' | 'docs', hash?: string) => {
    setMobileOpen(false);
    onNavigate(targetPage, hash);
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 shadow-lg backdrop-blur-xl transition-colors ${
          isLight
            ? 'border-zinc-200/90 bg-white/90 shadow-zinc-200/50'
            : 'border-zinc-800/80 bg-[#0C0C10]/85 shadow-black/40'
        }`}
      >
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <img
            src="/catchkit-logo.png"
            alt="CatchKit Logo"
            className="h-7 w-7 rounded-md object-contain transition-transform group-hover:scale-105"
          />
          <span
            className={`text-sm font-bold tracking-tight ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
          >
            CatchKit
          </span>
        </button>

        {/* Center: Clean Flat Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => handleLink('home', '#features')}
            className={`text-sm font-medium transition-colors ${
              isLight
                ? 'text-zinc-600 hover:text-zinc-950'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {t.features}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', '#how-it-works')}
            className={`text-sm font-medium transition-colors ${
              isLight
                ? 'text-zinc-600 hover:text-zinc-950'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {t.howItWorks}
          </button>
          <button
            type="button"
            onClick={() => handleLink('docs')}
            className={`text-sm font-medium transition-colors ${
              page === 'docs'
                ? 'text-rose-500 font-semibold'
                : isLight
                  ? 'text-zinc-600 hover:text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
            }`}
          >
            {t.docs}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', '#faq')}
            className={`text-sm font-medium transition-colors ${
              isLight
                ? 'text-zinc-600 hover:text-zinc-950'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {t.faq}
          </button>
        </nav>

        {/* Right: Clean Actions */}
        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
              isLight
                ? 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
            title={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
              isLight
                ? 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-zinc-700" />
            )}
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              isLight
                ? 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                : 'border-zinc-800 bg-[#09090B] text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Github className="h-3.5 w-3.5" />
            <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {starCount}
            </span>
          </a>

          <button
            type="button"
            onClick={() => handleLink('docs')}
            className="inline-flex h-8 items-center justify-center rounded-lg bg-rose-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
          >
            {t.getStarted}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-xs font-medium ${
              isLight
                ? 'border-zinc-200 bg-zinc-50 text-zinc-700'
                : 'border-zinc-800 bg-[#09090B] text-zinc-300'
            }`}
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
              isLight
                ? 'border-zinc-200 bg-zinc-50 text-zinc-700'
                : 'border-zinc-800 bg-[#09090B] text-zinc-300'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-zinc-700" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
              isLight
                ? 'border-zinc-200 bg-zinc-50 text-zinc-700'
                : 'border-zinc-800 bg-[#09090B] text-zinc-300'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`mx-auto mt-2 max-w-6xl rounded-2xl border p-3 shadow-xl md:hidden ${
            isLight
              ? 'border-zinc-200 bg-white text-zinc-800'
              : 'border-zinc-800 bg-[#0C0C10] text-zinc-200'
          }`}
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLink('home', '#features')}
              className="rounded-lg px-3 py-2 text-start text-sm font-medium hover:bg-zinc-900"
            >
              {t.features}
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', '#how-it-works')}
              className="rounded-lg px-3 py-2 text-start text-sm font-medium hover:bg-zinc-900"
            >
              {t.howItWorks}
            </button>
            <button
              type="button"
              onClick={() => handleLink('docs')}
              className="rounded-lg px-3 py-2 text-start text-sm font-medium hover:bg-zinc-900"
            >
              {t.docs}
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', '#faq')}
              className="rounded-lg px-3 py-2 text-start text-sm font-medium hover:bg-zinc-900"
            >
              {t.faq}
            </button>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-zinc-900"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" /> GitHub
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-amber-400">
                <Star className="h-3 w-3 fill-amber-400" />
                {starCount}
              </span>
            </a>
            <button
              type="button"
              onClick={() => handleLink('docs')}
              className="mt-1 inline-flex h-10 items-center justify-center rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-500"
            >
              {t.getStarted}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
