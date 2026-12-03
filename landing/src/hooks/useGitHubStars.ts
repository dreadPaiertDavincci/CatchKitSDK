import { useCallback, useEffect, useState } from 'react';

const REPO_API = 'https://api.github.com/repos/dreadPaiertDavincci/CatchKitSDK';

export function useGitHubStars(pollIntervalMs = 30000) {
  const [stars, setStars] = useState<number | null>(() => {
    const cached = localStorage.getItem('catchkit-github-stars');
    if (cached !== null) {
      const parsed = Number(cached);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  });

  const fetchStars = useCallback(async () => {
    try {
      const res = await fetch(REPO_API, { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { stargazers_count?: number };
      if (typeof data.stargazers_count === 'number') {
        setStars(data.stargazers_count);
        localStorage.setItem('catchkit-github-stars', String(data.stargazers_count));
      }
    } catch {
      // Ignore network errors; keep last known count
    }
  }, []);

  useEffect(() => {
    void fetchStars();

    const timer = window.setInterval(() => {
      void fetchStars();
    }, pollIntervalMs);

    const onFocus = () => {
      void fetchStars();
    };
    window.addEventListener('focus', onFocus);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
    };
  }, [fetchStars, pollIntervalMs]);

  return stars;
}
