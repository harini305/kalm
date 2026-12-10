'use client';
// Tiny cross-section events (room picked on the map, room chosen for booking, Kalm Days tab).
export const emit = (name, detail) => window.dispatchEvent(new CustomEvent(`kalm:${name}`, { detail }));
export const on = (name, fn) => {
  const h = (e) => fn(e.detail);
  window.addEventListener(`kalm:${name}`, h);
  return () => window.removeEventListener(`kalm:${name}`, h);
};
export const goTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
};
