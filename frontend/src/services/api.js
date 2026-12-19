import axios from 'axios';

// Same-origin by default: the dev server proxies /api and /uploads to the backend (vite.config.js)
// and in production Nginx serves the SPA, /api and /uploads from one domain.
// VITE_API_URL / VITE_ASSET_URL are optional overrides, but a loopback address is ignored in
// production builds so a copied development .env can never ship "localhost" to visitors.
const isLoopbackUrl = (value) =>
  /^https?:\/\/(localhost|127\.\d+\.\d+\.\d+|\[::1\])(:\d+)?(\/|$)/i.test(value);

const configuredUrl = (value, fallback) => {
  const url = String(value || '').trim().replace(/\/+$/, '');
  if (!url) return fallback;
  if (import.meta.env.PROD && isLoopbackUrl(url)) return fallback;
  return url;
};

export const API_BASE = configuredUrl(import.meta.env.VITE_API_URL, '/api');
export const ASSET_BASE = configuredUrl(import.meta.env.VITE_ASSET_URL, '');

const api = axios.create({
  baseURL: API_BASE,
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('zynovate_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname.startsWith('/admin')) {
      localStorage.removeItem('zynovate_admin_token');
    }
    return Promise.reject(err);
  }
);

export function resolveAssetUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/assets/')) return path;
  return `${ASSET_BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

export default api;
