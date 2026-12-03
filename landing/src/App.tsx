import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Documentation } from './components/Documentation';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { DocumentationPage } from './pages/DocumentationPage';
import { useGitHubStars } from './hooks/useGitHubStars';
import type { Lang } from './data/landingData';

type Page = 'home' | 'docs';
type Theme = 'dark' | 'light';

export function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('catchkit-landing-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('catchkit-landing-lang');
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [page, setPage] = useState<Page>(() =>
    window.location.pathname === '/docs' ? 'docs' : 'home',
  );

  const stars = useGitHubStars();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('catchkit-landing-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('catchkit-landing-lang', lang);
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setPage(window.location.pathname === '/docs' ? 'docs' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (targetPage: Page, hash?: string) => {
    setPage(targetPage);
    const nextPath = targetPage === 'docs' ? '/docs' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath + (hash ?? ''));
    }

    if (targetPage === 'docs') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        page={page}
        onNavigate={navigate}
        stars={stars}
      />

      {page === 'docs' ? (
        <DocumentationPage lang={lang} onBackHome={() => navigate('home')} />
      ) : (
        <main>
          <Hero lang={lang} stars={stars} onOpenDocs={() => navigate('docs')} />
          <Features lang={lang} />
          <HowItWorks lang={lang} />
          <Documentation lang={lang} onOpenDocs={() => navigate('docs')} />
          <Faq lang={lang} />
        </main>
      )}

      <Footer lang={lang} />
    </div>
  );
}

export default App;
