/**
 * 1.1.0: the website's look, set by the committee in Accounts → Website → Look of the website (public/site):
 *   theme:  one of THEMES (colours of buttons, links, header bar)
 *   banner: { on, text, tone: 'info'|'warn'|'urgent', place: 'top'|'bottom', link, linkText, until, onAccounts }
 * The theme is kept in this browser too, so the next visit opens in the right colours at once.
 */
import { esc } from './data.js';

export const THEMES = {
  iris: { label: 'Iris (purple)', colour: '#5B3A9B' },
  classic: { label: 'Classic blue', colour: '#2D3E9A' },
  teal: { label: 'Teal', colour: '#0E6B68' },
  green: { label: 'Green', colour: '#2E6B33' },
  maroon: { label: 'Maroon', colour: '#8A2638' },
  saffron: { label: 'Saffron', colour: '#C96A12' }
};
export const DEFAULT_THEME = 'iris';
export const BANNER_TONES = { info: 'Information', warn: 'Important (amber)', urgent: 'Urgent (red)' };

export function applyTheme(theme) {
  const t = THEMES[theme] ? theme : DEFAULT_THEME;
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('siteTheme', t); } catch (e) { /* private mode */ }
  return t;
}

const todayIST = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

/** Shows (or removes) the banner. where: 'public' or 'accounts'. */
export function applyBanner(banner, where = 'public') {
  document.querySelectorAll('.site-banner').forEach((el) => el.remove());
  const b = banner || {};
  if (!b.on || !String(b.text || '').trim()) return;
  if (where === 'accounts' && !b.onAccounts) return;
  if (b.until && b.until < todayIST()) return;
  const key = `bannerClosed:${String(b.text).slice(0, 60)}`;
  try { if (b.tone !== 'urgent' && sessionStorage.getItem(key)) return; } catch (e) { /* ignore */ }
  const link = /^https?:\/\/|^#|^[\w-]+\.html/.test(String(b.link || '')) ? b.link : '';
  const el = document.createElement('div');
  el.className = `site-banner tone-${BANNER_TONES[b.tone] ? b.tone : 'info'}${b.place === 'bottom' ? ' at-bottom' : ''}`;
  el.setAttribute('role', b.tone === 'urgent' ? 'alert' : 'status');
  el.innerHTML = `<div class="wrap"><span>${esc(b.text)}</span>${link ? `<a href="${esc(link)}"${/^https?:/.test(link) ? ' target="_blank" rel="noopener"' : ''}>${esc(b.linkText || 'More')}</a>` : ''}${b.tone !== 'urgent' ? '<button class="sb-close" type="button" aria-label="Hide this message">×</button>' : ''}</div>`;
  el.querySelector('.sb-close')?.addEventListener('click', () => { el.remove(); try { sessionStorage.setItem(key, '1'); } catch (e) { /* ignore */ } });
  const header = document.querySelector('.site-header');
  if (b.place === 'bottom') document.body.appendChild(el);
  else if (header) header.before(el);
  else document.body.prepend(el);
}

export function applySiteLook(site, where = 'public') {
  applyTheme(site?.theme);
  applyBanner(site?.banner, where);
}
