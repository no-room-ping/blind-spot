// The only place the offline worker is registered. It never runs in dev, in an
// embedded preview or on Lovable preview hosts, where a cached copy would hide new changes.
const SW_URL = '/sw.js';
const OFFLINE_PAGES = ['/', '/observation', '/prep', '/clinics'];
const PREVIEW_HOSTS = ['id-preview--19e67807-bdee-4c7d-9dcc-409811446e1b.lovable.app'];

export function isOfflineAllowed(hostname: string, search: string, framed: boolean, prod: boolean): boolean {
  const host = hostname.toLowerCase();
  if (!prod || framed) return false;
  if (new URLSearchParams(search).get('sw') === 'off') return false;
  if (PREVIEW_HOSTS.includes(host)) return false;
  const label = host.split('.')[0] ?? '';
  const lovableHost = ['.lovable.app', '.gpt-eng.com', '.gptengineer.run'].some(suffix => host.endsWith(suffix));
  if (lovableHost && (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label) || /^project--.+-dev$/.test(label))) return false;
  for (const domain of ['lovableproject.com', 'lovableproject-dev.com', 'beta.lovable.dev']) if (host === domain || host.endsWith(`.${domain}`)) return false;
  return true;
}

async function removeAppWorkers() {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(registrations.filter(r => [r.active, r.waiting, r.installing].some(w => w && new URL(w.scriptURL).pathname === SW_URL)).map(r => r.unregister()));
}

export async function registerOffline(): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  let framed = true;
  try { framed = window.self !== window.top; } catch { framed = true; }
  try {
    if (!isOfflineAllowed(window.location.hostname, window.location.search, framed, import.meta.env.PROD)) { await removeAppWorkers(); return; }
    const registration = await navigator.serviceWorker.register(SW_URL, { scope: '/' });
    await navigator.serviceWorker.ready;
    // Pages are kept for offline use only after a visit, so store the three screens now.
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    for (const page of new Set([window.location.pathname, ...OFFLINE_PAGES])) if (!(await cache.match(page))) await cache.add(page).catch(() => undefined);
  } catch { /* offline support is optional; the app works without it */ }
}
