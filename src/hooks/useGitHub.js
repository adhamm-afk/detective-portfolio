import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function useGitHub(username = PROFILE.githubUsername) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadGitHub() {
      setLoading(true);
      setError(null);
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`),
        ]);

        if (!userRes.ok) {
          throw new Error(`GitHub status ${userRes.status}`);
        }

        const userData = await userRes.json();
        const reposData = reposRes.ok ? await reposRes.json() : [];

        if (!active) return;
        setProfile(userData);
        setRepos(Array.isArray(reposData) ? reposData.filter((r) => !r.fork || r.stargazers_count > 0) : []);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Unable to reach GitHub API right now');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadGitHub();
    return () => {
      active = false;
    };
  }, [username]);

  return { profile, repos, loading, error };
}
