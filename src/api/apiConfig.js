const DEFAULT_API_HOST = '';
const LOCAL_API_HOST = 'http://localhost:8080';

const rawHost =
  import.meta.env?.VITE_API_BASE_HOST != null && import.meta.env.VITE_API_BASE_HOST !== ''
    ? import.meta.env.VITE_API_BASE_HOST
    : import.meta.env?.DEV
      ? LOCAL_API_HOST
      : DEFAULT_API_HOST;

const normalizeHost = (() => {
  if (!rawHost) return '';
  return rawHost.endsWith('/') ? rawHost.slice(0, -1) : rawHost;
})();

export const apiHost = normalizeHost;

export const buildApiBaseUrl = (path) => {
  if (!path?.startsWith('/')) {
    throw new Error(`API path must start with '/'. Received: ${path ?? 'undefined'}`);
  }
  return `${apiHost}${path}`;
};
