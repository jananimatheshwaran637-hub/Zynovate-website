import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import {
  DEFAULT_SETTINGS,
  DEFAULT_COURSES,
  DEFAULT_SERVICES,
  DEFAULT_PROJECTS,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_PROMO_VIDEOS,
} from '../config/siteConfig';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [data, setData] = useState({
    settings: DEFAULT_SETTINGS,
    achievements: DEFAULT_ACHIEVEMENTS,
    courses: DEFAULT_COURSES,
    services: DEFAULT_SERVICES,
    projects: DEFAULT_PROJECTS,
    promotionalVideos: DEFAULT_PROMO_VIDEOS,
  });
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  const refreshSiteData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get('/public/bootstrap');
      setData((prev) => ({
        settings: { ...prev.settings, ...(res.data.settings || {}) },
        achievements: res.data.achievements?.length ? res.data.achievements : prev.achievements,
        courses: res.data.courses?.length ? res.data.courses : prev.courses,
        services: res.data.services?.length ? res.data.services : prev.services,
        projects: res.data.projects?.length ? res.data.projects : prev.projects,
        promotionalVideos: Array.isArray(res.data.promotionalVideos)
          ? res.data.promotionalVideos
          : prev.promotionalVideos,
      }));
      setApiConnected(true);
    } catch {
      setApiConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refreshSiteData(); }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ ...data, loading, apiConnected, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
